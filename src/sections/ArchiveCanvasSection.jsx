import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ARCHIVE_COLS,
  ARCHIVE_ROWS,
  ARCHIVE_TILES,
} from '../data/archiveTiles';

const BASE_HEIGHT = 100;
const EXPANDED_HEIGHT = 518;
const TILE_GAP = 100;

function wrapModulo(val, max) {
  return ((val % max) + max) % max;
}

function getWrappedDelta(a, b, period) {
  return wrapModulo(a - b + period / 2, period) - period / 2;
}

export default function ArchiveCanvasSection() {
  const viewportRef = useRef(null);
  const [viewport, setViewport] = useState({ width: 1440, height: 720 });
  const [expandedIndex, setExpandedIndex] = useState(() => {
    const initial = ARCHIVE_TILES.find((t) => t.isInitialSpotlight);
    return initial ? initial.index : 66;
  });

  // Precompute deterministic unzoomed grid geometry (100px gap X & Y)
  const layout = useMemo(() => {
    const colWidths = Array(ARCHIVE_COLS).fill(100);
    ARCHIVE_TILES.forEach((t) => {
      const w = BASE_HEIGHT * t.ratio;
      if (w > colWidths[t.col]) colWidths[t.col] = w;
    });

    const colOffsets = [];
    let accX = 0;
    for (let c = 0; c < ARCHIVE_COLS; c += 1) {
      colOffsets.push(accX);
      accX += colWidths[c] + TILE_GAP;
    }

    const totalWidth = accX;
    const rowPitch = BASE_HEIGHT + TILE_GAP; // 200px
    const totalHeight = ARCHIVE_ROWS * rowPitch;

    const positions = ARCHIVE_TILES.map((t) => {
      const baseW = BASE_HEIGHT * t.ratio;
      return {
        ...t,
        baseW,
        baseH: BASE_HEIGHT,
        cx: colOffsets[t.col] + colWidths[t.col] / 2,
        cy: t.row * rowPitch + BASE_HEIGHT / 2,
      };
    });

    return { positions, totalWidth, totalHeight, rowPitch };
  }, []);

  const initialSpotlight = layout.positions[expandedIndex] || layout.positions[0];

  const panRef = useRef({
    x: initialSpotlight.cx,
    y: initialSpotlight.cy,
    targetX: initialSpotlight.cx,
    targetY: initialSpotlight.cy,
    vx: 0,
    vy: 0,
  });

  const [renderPan, setRenderPan] = useState({
    x: panRef.current.x,
    y: panRef.current.y,
  });

  const dragRef = useRef({
    active: false,
    lastX: 0,
    lastY: 0,
    movedDist: 0,
  });
  const [isDragging, setIsDragging] = useState(false);

  // Measure viewport dimensions
  useEffect(() => {
    const updateSize = () => {
      if (!viewportRef.current) return;
      setViewport({
        width: viewportRef.current.clientWidth,
        height: viewportRef.current.clientHeight,
      });
    };
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  // Smooth spring animation loop for infinite pan + inertia
  useEffect(() => {
    let rafId = null;
    const step = () => {
      const p = panRef.current;
      if (!dragRef.current.active) {
        p.targetX += p.vx;
        p.targetY += p.vy;
        p.vx *= 0.91;
        p.vy *= 0.91;
        if (Math.abs(p.vx) < 0.05) p.vx = 0;
        if (Math.abs(p.vy) < 0.05) p.vy = 0;
      }

      const dx = p.targetX - p.x;
      const dy = p.targetY - p.y;
      if (Math.abs(dx) > 0.05 || Math.abs(dy) > 0.05) {
        p.x += dx * 0.16;
        p.y += dy * 0.16;
        setRenderPan({ x: p.x, y: p.y });
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Wheel scrolling pans infinitely and collapses any expanded spotlight
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return undefined;

    const handleWheel = (e) => {
      e.preventDefault();
      setExpandedIndex((prev) => (prev !== null ? null : prev));
      panRef.current.targetX += e.deltaX * 0.9;
      panRef.current.targetY += e.deltaY * 0.9;
      panRef.current.vx = 0;
      panRef.current.vy = 0;
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, []);

  const handlePointerDown = (e) => {
    if (e.button !== 0) return;
    dragRef.current = {
      active: true,
      lastX: e.clientX,
      lastY: e.clientY,
      movedDist: 0,
    };
    panRef.current.vx = 0;
    panRef.current.vy = 0;
    setIsDragging(true);
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.lastX;
    const dy = e.clientY - dragRef.current.lastY;
    dragRef.current.movedDist += Math.hypot(dx, dy);
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;

    if (dragRef.current.movedDist > 5) {
      setExpandedIndex((prev) => (prev !== null ? null : prev));
    }

    panRef.current.targetX -= dx;
    panRef.current.targetY -= dy;
    panRef.current.vx = -dx * 0.45;
    panRef.current.vy = -dy * 0.45;
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
    setIsDragging(false);
  };

  const handleTileClick = useCallback(
    (tile) => {
      if (dragRef.current.movedDist > 6) return;

      if (expandedIndex === tile.index) {
        setExpandedIndex(null);
        return;
      }

      // Compute exact unshifted shortest delta from current pan to clicked tile center
      const dx = getWrappedDelta(tile.cx, panRef.current.x, layout.totalWidth);
      const dy = getWrappedDelta(tile.cy, panRef.current.y, layout.totalHeight);

      panRef.current.targetX = panRef.current.x + dx;
      panRef.current.targetY = panRef.current.y + dy;
      panRef.current.vx = 0;
      panRef.current.vy = 0;
      setExpandedIndex(tile.index);
    },
    [expandedIndex, layout.totalHeight, layout.totalWidth]
  );

  // Compute expanded spotlight dimensions clamped safely inside both height and width (mobile 375px!)
  const expandedTile =
    expandedIndex !== null ? layout.positions[expandedIndex] : null;
  const maxExpandedWidth = Math.max(180, viewport.width - 28);
  const maxTileHeight = expandedTile
    ? Math.min(
        EXPANDED_HEIGHT,
        viewport.height * 0.72,
        maxExpandedWidth / expandedTile.ratio
      )
    : BASE_HEIGHT;

  const extraYShift = expandedTile ? (maxTileHeight - BASE_HEIGHT) / 2 : 0;
  const extraXShift = expandedTile
    ? (maxTileHeight * expandedTile.ratio - expandedTile.baseW) / 2
    : 0;

  return (
    <section
      ref={viewportRef}
      className={`archive-canvas-viewport ${isDragging ? 'is-grabbing' : ''}`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onPointerLeave={handlePointerUp}
      aria-label="Ideas Infinite Visual Archive"
    >
      <div className="archive-canvas-stage">
        {layout.positions.map((tile) => {
          const isExpanded = expandedIndex === tile.index;

          let relX = getWrappedDelta(tile.cx, renderPan.x, layout.totalWidth);
          let relY = getWrappedDelta(tile.cy, renderPan.y, layout.totalHeight);

          // Push neighbors cleanly relative to expandedTile (prevents row/col overlap)
          if (expandedTile && !isExpanded) {
            const dyFromExp = getWrappedDelta(
              tile.cy,
              expandedTile.cy,
              layout.totalHeight
            );
            const dxFromExp = getWrappedDelta(
              tile.cx,
              expandedTile.cx,
              layout.totalWidth
            );

            if (tile.row !== expandedTile.row) {
              relY += dyFromExp >= 0 ? extraYShift : -extraYShift;
            } else {
              relX += dxFromExp >= 0 ? extraXShift : -extraXShift;
            }
          }

          const screenCenterX = viewport.width / 2 + relX;
          const screenCenterY = viewport.height / 2 + relY;

          const tileH = isExpanded ? maxTileHeight : BASE_HEIGHT;
          const tileW = tileH * tile.ratio;

          if (
            screenCenterX + tileW / 2 < -260 ||
            screenCenterX - tileW / 2 > viewport.width + 260 ||
            screenCenterY + tileH / 2 < -260 ||
            screenCenterY - tileH / 2 > viewport.height + 260
          ) {
            return null;
          }

          return (
            <button
              key={tile.id}
              type="button"
              className={`archive-tile ${isExpanded ? 'is-expanded' : ''}`}
              onClick={() => handleTileClick(tile)}
              style={{
                width: `${tileW}px`,
                height: `${tileH}px`,
                transform: `translate3d(${screenCenterX - tileW / 2}px, ${
                  screenCenterY - tileH / 2
                }px, 0)`,
              }}
              aria-label={`Inspect idea: ${tile.title}`}
              aria-pressed={isExpanded}
            >
              <img src={tile.src} alt={tile.title} draggable={false} />
            </button>
          );
        })}
      </div>
    </section>
  );
}
