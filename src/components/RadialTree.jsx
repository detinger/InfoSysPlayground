import { useMemo } from 'react';
import { hierarchy, cluster } from 'd3-hierarchy';
import { linkRadial } from 'd3-shape';

const TIER_RADIUS = {
  root: 0,
  ips: 2100,
  module_group: 2850,
  module: 3800,
  sub_module: 4600,
  entity: 4900,
  sub_entity: 5400,
};

const TIER_FILL = {
  root: '#202632',
  ips: '#3B4252',
  module_group: '#5E81AC',
  module: '#81A1C1',
  sub_module: '#88C0D0',
  entity: '#D8DEE9',
  sub_entity: '#ECEFF4',
};

const TIER_RADIUS_PX = {
  root: 900,
  ips: 620,
  module_group: 340,
  module: 240,
  sub_module: 240,
  entity: 90,
  sub_entity: 64,
};

const TIER_FONT_PX = {
  root: 180,
  ips: 140,
  module_group: 78,
  module: 64,
  sub_module: 58,
  entity: 28,
  sub_entity: 22,
};

const TIER_TEXT_FILL = {
  root: '#ECEFF4',
  ips: '#ECEFF4',
  module_group: '#ECEFF4',
  module: '#2E3440',
  sub_module: '#2E3440',
  entity: '#2E3440',
  sub_entity: '#2E3440',
};

const MODULE_GROUP_Y_OFFSET = -520;
const SELECTED_HIGHLIGHT = '#EBCB8B';
const DEFAULT_LINK = '#7B88A1';
const DEFAULT_GROUP_LINK = '#C6A0C4';

function getTier(d) {
  if (d.data.tier === 'module' && d.depth > 2) return 'sub_module';
  if (d.data.tier === 'entity' && d.depth > 3) return 'sub_entity';
  if (d.data.tier) return d.data.tier;
  return ['root', 'ips', 'module', 'entity', 'sub_entity'][d.depth] || 'entity';
}

function wrapText(text, maxChars) {
  const words = String(text || '').split(/\s+/);
  const lines = [];
  let line = '';

  for (const word of words) {
    const nextLine = `${line} ${word}`.trim();

    if (nextLine.length > maxChars) {
      if (line) lines.push(line);
      line = word;
    } else {
      line = nextLine;
    }
  }

  if (line) lines.push(line);
  return lines;
}

function cloneForLayout(node, moduleGroupName = null) {
  const next = { ...node };
  delete next.children;

  if (moduleGroupName) {
    next.moduleGroupName = moduleGroupName;
  }

  if (node.children?.length) {
    next.children = node.children.map((child) => cloneForLayout(child));
  }

  return next;
}

function flattenModuleGroups(node, groups = [], parentName = null) {
  const next = { ...node };
  delete next.children;

  if (node.children?.length) {
    next.children = node.children.flatMap((child) => {
      if (child.tier === 'module_group') {
        groups.push({
          node: child,
          parentName: node.name,
          childNames: (child.children || []).map((groupChild) => groupChild.name),
        });

        return (child.children || []).map((groupChild) => cloneForLayout(groupChild, child.name));
      }

      return [flattenModuleGroups(child, groups, parentName)];
    });
  }

  return next;
}

function getPolarPoint(node) {
  const angle = node.x - Math.PI / 2;
  return {
    x: node.y * Math.cos(angle),
    y: node.y * Math.sin(angle),
  };
}

function getModuleGroupPoint(marker) {
  const point = getPolarPoint(marker);
  return {
    x: point.x,
    y: point.y + MODULE_GROUP_Y_OFFSET,
  };
}

function getLinePath(source, target) {
  return `M${source.x},${source.y}L${target.x},${target.y}`;
}

function getAverageAngle(nodes) {
  const vector = nodes.reduce(
    (sum, node) => ({
      x: sum.x + Math.cos(node.x),
      y: sum.y + Math.sin(node.x),
    }),
    { x: 0, y: 0 },
  );

  const angle = Math.atan2(vector.y / nodes.length, vector.x / nodes.length);
  return angle < 0 ? angle + 2 * Math.PI : angle;
}

function getFittedFontSize(lines, fontSize, radius) {
  const longestLine = lines.reduce((longest, line) => Math.max(longest, line.length), 1);
  const maxByWidth = (radius * 1.65) / (longestLine * 0.55);
  const maxByHeight = (radius * 1.55) / (lines.length * 1.1);
  return Math.min(fontSize, maxByWidth, maxByHeight);
}

function getNodeRadius(node) {
  const tier = getTier(node);
  return TIER_RADIUS_PX[tier] ?? 80;
}

function collectDescendantNames(node, names = new Set()) {
  if (!node) return names;

  names.add(node.data.name);
  node.children?.forEach((child) => collectDescendantNames(child, names));
  return names;
}

function collectAncestorNames(node, names = new Set()) {
  let current = node;

  while (current) {
    names.add(current.data.name);
    current = current.parent;
  }

  return names;
}

function addSameRingSpacing(nodes, padding = 36) {
  const nodesByRadius = new Map();

  nodes.forEach((node) => {
    if (!nodesByRadius.has(node.y)) nodesByRadius.set(node.y, []);
    nodesByRadius.get(node.y).push(node);
  });

  nodesByRadius.forEach((ringNodes, ringRadius) => {
    if (ringRadius === 0 || ringNodes.length < 2) return;

    const sorted = [...ringNodes].sort((a, b) => a.x - b.x);
    const positioned = sorted.map((node) => ({ node, x: node.x }));

    for (let pass = 0; pass < 4; pass += 1) {
      for (let index = 1; index < positioned.length; index += 1) {
        const previous = positioned[index - 1];
        const current = positioned[index];
        const minGap = (getNodeRadius(previous.node) + getNodeRadius(current.node) + padding) / ringRadius;

        if (current.x - previous.x < minGap) {
          current.x = previous.x + minGap;
        }
      }
    }

    const overflow = positioned[positioned.length - 1].x - positioned[0].x - 2 * Math.PI;
    const offset = overflow > 0 ? overflow / 2 : 0;

    positioned.forEach(({ node, x }) => {
      const nextX = (x - offset + 2 * Math.PI) % (2 * Math.PI);
      node.x = nextX;
    });
  });
}

function normalizeAngle(angle) {
  return (angle + 2 * Math.PI) % (2 * Math.PI);
}

function getAngleDistance(a, b) {
  const distance = Math.abs(normalizeAngle(a) - normalizeAngle(b));
  return Math.min(distance, 2 * Math.PI - distance);
}

function getSignedAngleDelta(from, to) {
  return Math.atan2(Math.sin(to - from), Math.cos(to - from));
}

function distributeTierEvenly(nodes, tierName, options = {}) {
  const { alignToParents = false } = options;
  const tierNodes = nodes.filter((node) => getTier(node) === tierName);

  tierNodes.sort((a, b) => {
    if (!alignToParents) return a.x - b.x;

    const parentDiff = (a.parent?.x ?? a.x) - (b.parent?.x ?? b.x);
    return parentDiff || a.x - b.x;
  });

  if (tierNodes.length < 2) return;

  const step = (2 * Math.PI) / tierNodes.length;
  const startAngle = alignToParents
    ? tierNodes.reduce(
        (bestStart, node, index) => {
          const candidateStart = normalizeAngle((node.parent?.x ?? node.x) - index * step);
          const score = tierNodes.reduce((total, candidateNode, candidateIndex) => {
            const targetAngle = candidateNode.parent?.x ?? candidateNode.x;
            const slotAngle = candidateStart + candidateIndex * step;
            const distance = getAngleDistance(slotAngle, targetAngle);
            return total + distance * distance;
          }, 0);

          return score < bestStart.score ? { angle: candidateStart, score } : bestStart;
        },
        { angle: tierNodes[0].x, score: Infinity },
      ).angle
    : tierNodes[0].x;

  tierNodes.forEach((node, index) => {
    node.x = normalizeAngle(startAngle + index * step);
  });
}

function softlyGroupTierTowardParents(nodes, tierName, strength = 0.45, maxStepRatio = 0.48) {
  const tierNodes = nodes
    .filter((node) => getTier(node) === tierName && node.parent)
    .sort((a, b) => a.x - b.x);

  if (tierNodes.length < 2) return;

  const step = (2 * Math.PI) / tierNodes.length;
  const maxShift = step * maxStepRatio;

  tierNodes.forEach((node) => {
    const parentAngle = node.parent.x;
    const delta = getSignedAngleDelta(node.x, parentAngle);
    const shift = Math.max(-maxShift, Math.min(maxShift, delta * strength));
    node.x = normalizeAngle(node.x + shift);
  });
}

export default function RadialTree({ data, onNodeClick, selectedName }) {
  const { layout, moduleGroupMarkers } = useMemo(() => {
    const groups = [];
    const layoutData = flattenModuleGroups(data, groups);
    const root = hierarchy(layoutData);

    cluster()
      .size([2 * Math.PI, 3000])
      .separation((a, b) => (a.parent === b.parent ? 1 : 2) / Math.max(a.depth, 1))(root);

    root.descendants().forEach((d) => {
      const tier = getTier(d);
      if (TIER_RADIUS[tier] !== undefined) d.y = TIER_RADIUS[tier];
    });

    const descendants = root.descendants();
    addSameRingSpacing(descendants);
    distributeTierEvenly(descendants, 'ips');
    distributeTierEvenly(descendants, 'module');
    distributeTierEvenly(descendants, 'entity', { alignToParents: true });
    distributeTierEvenly(descendants, 'sub_entity', { alignToParents: true });
    softlyGroupTierTowardParents(descendants, 'sub_entity');

    const markers = groups.map((group) => {
      const childNodes = descendants.filter((node) => node.data.moduleGroupName === group.node.name);
      const parent = descendants.find((node) => node.data.name === group.parentName);
      const x = childNodes.length ? getAverageAngle(childNodes) : parent?.x ?? 0;

      return {
        data: group.node,
        parent,
        children: childNodes,
        x,
        y: TIER_RADIUS.module_group,
      };
    });

    return { layout: root, moduleGroupMarkers: markers };
  }, [data]);

  const nodes = layout.descendants();
  const links = layout.links();
  const linkGen = linkRadial().angle((d) => d.x).radius((d) => d.y);
  const viewBoxSize = 7300;
  const highlightedNames = useMemo(() => {
    if (!selectedName) return new Set();

    const selectedNode = nodes.find((node) => node.data.name === selectedName);
    const selectedMarker = moduleGroupMarkers.find((marker) => marker.data.name === selectedName);
    const names = new Set();

    if (selectedNode) {
      collectAncestorNames(selectedNode, names);
      collectDescendantNames(selectedNode, names);
    }

    if (selectedMarker) {
      names.add(selectedMarker.data.name);

      if (selectedMarker.parent) {
        collectAncestorNames(selectedMarker.parent, names);
      }

      selectedMarker.children.forEach((child) => {
        collectDescendantNames(child, names);
      });
    }

    moduleGroupMarkers.forEach((marker) => {
      const containsHighlightedChild = marker.children.some((child) =>
        names.has(child.data.name),
      );
      if (containsHighlightedChild) names.add(marker.data.name);
    });

    return names;
  }, [moduleGroupMarkers, nodes, selectedName]);

  const isHighlightedLink = (sourceName, targetName) =>
    highlightedNames.has(sourceName) && highlightedNames.has(targetName);

  const getLinkStyle = (isHighlighted, width) => ({
    stroke: isHighlighted ? SELECTED_HIGHLIGHT : DEFAULT_LINK,
    strokeOpacity: isHighlighted ? 0.95 : 0.68,
    strokeWidth: isHighlighted ? width + 4 : width + 1,
  });

  const getGroupLinkStyle = (isHighlighted, width) => ({
    stroke: isHighlighted ? SELECTED_HIGHLIGHT : DEFAULT_GROUP_LINK,
    strokeOpacity: isHighlighted ? 0.95 : width === 3 ? 0.72 : 0.64,
    strokeWidth: isHighlighted ? width + 4 : width + 1,
  });

  const getLinkPath = (link) => {
    if (link.source.depth !== 0) return linkGen(link);

    return linkGen({
      source: { ...link.source, x: link.target.x },
      target: link.target,
    });
  };

  return (
    <svg
      viewBox={`-${viewBoxSize} -${viewBoxSize} ${viewBoxSize * 2} ${viewBoxSize * 2}`}
      width="100%"
      height="100%"
      style={{ display: 'block' }}
      aria-label="Radijalni prikaz poslovnih funkcija"
    >
      <g>
        {links.map((link, index) => {
          const isHighlighted = isHighlightedLink(link.source.data.name, link.target.data.name);
          const linkStyle = getLinkStyle(isHighlighted, 2);

          return (
            <path
              key={`link-${index}`}
              d={getLinkPath(link)}
              fill="none"
              stroke={linkStyle.stroke}
              strokeOpacity={linkStyle.strokeOpacity}
              strokeWidth={linkStyle.strokeWidth}
            />
          );
        })}

        {moduleGroupMarkers.map((marker) => (
          <g key={`group-marker-${marker.data.name}`}>
            {marker.parent &&
              (() => {
                const parentLinkStyle = getGroupLinkStyle(
                  isHighlightedLink(marker.parent.data.name, marker.data.name),
                  3,
                );

                return (
                  <path
                    d={getLinePath(getPolarPoint(marker.parent), getModuleGroupPoint(marker))}
                    fill="none"
                    stroke={parentLinkStyle.stroke}
                    strokeDasharray="18 18"
                    strokeOpacity={parentLinkStyle.strokeOpacity}
                    strokeWidth={parentLinkStyle.strokeWidth}
                  />
                );
              })()}
            {marker.children.map((child) => {
              const groupLinkStyle = getGroupLinkStyle(
                isHighlightedLink(marker.data.name, child.data.name),
                2.5,
              );

              return (
                <path
                  key={`group-child-link-${marker.data.name}-${child.data.name}`}
                  d={getLinePath(getModuleGroupPoint(marker), getPolarPoint(child))}
                  fill="none"
                  stroke={groupLinkStyle.stroke}
                  strokeDasharray="10 14"
                  strokeOpacity={groupLinkStyle.strokeOpacity}
                  strokeWidth={groupLinkStyle.strokeWidth}
                />
              );
            })}
          </g>
        ))}

        {nodes.map((node) => {
          const tier = getTier(node);
          const { x, y } = getPolarPoint(node);
          const radius = TIER_RADIUS_PX[tier] ?? 80;
          const fontSize = TIER_FONT_PX[tier] ?? 14;
          const isSelected = selectedName && node.data.name === selectedName;
          const maxChars = Math.max(8, Math.floor((radius * 1.7) / (fontSize * 0.55)));
          const lines = wrapText(node.data.name, maxChars);
          const fittedFontSize = getFittedFontSize(lines, fontSize, radius);

          return (
            <g
              key={node.data.id || node.data.name}
              transform={`translate(${x},${y})`}
              onClick={(event) => {
                event.stopPropagation();
                onNodeClick?.(node.data, event.currentTarget);
              }}
              role="button"
              aria-label={node.data.name}
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  onNodeClick?.(node.data, event.currentTarget);
                }
              }}
              style={{ cursor: 'pointer' }}
            >
              <circle
                r={radius}
                fill={TIER_FILL[tier] ?? '#ECEFF4'}
                stroke={isSelected ? SELECTED_HIGHLIGHT : 'none'}
                strokeWidth={isSelected ? 8 : 0}
              />
              <text
                textAnchor="middle"
                dominantBaseline="middle"
                fontFamily="Avenir, system-ui, sans-serif"
                fontSize={fittedFontSize}
                fill={TIER_TEXT_FILL[tier] ?? '#2E3440'}
                style={{ pointerEvents: 'none', userSelect: 'none' }}
              >
                {lines.map((line, index) => (
                  <tspan
                    key={line + index}
                    x="0"
                    dy={index === 0 ? `${-(lines.length - 1) * 0.55}em` : '1.1em'}
                  >
                    {line}
                  </tspan>
                ))}
              </text>
            </g>
          );
        })}

        {moduleGroupMarkers.map((marker) => {
          const { x, y } = getModuleGroupPoint(marker);
          const radius = TIER_RADIUS_PX.module_group;
          const fontSize = TIER_FONT_PX.module_group;
          const isSelected = selectedName && marker.data.name === selectedName;
          const maxChars = Math.max(10, Math.floor((radius * 1.75) / (fontSize * 0.55)));
          const lines = wrapText(marker.data.name, maxChars);
          const fittedFontSize = getFittedFontSize(lines, fontSize, radius);

          return (
            <g
              key={`module-group-${marker.data.name}`}
              transform={`translate(${x},${y})`}
              onClick={(event) => {
                event.stopPropagation();
                onNodeClick?.(marker.data, event.currentTarget);
              }}
              role="button"
              aria-label={marker.data.name}
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  onNodeClick?.(marker.data, event.currentTarget);
                }
              }}
              style={{ cursor: 'pointer' }}
            >
              <circle
                r={radius}
                fill={TIER_FILL.module_group}
                stroke={isSelected ? SELECTED_HIGHLIGHT : 'none'}
                strokeWidth={isSelected ? 8 : 0}
              />
              <text
                textAnchor="middle"
                dominantBaseline="middle"
                fontFamily="Avenir, system-ui, sans-serif"
                fontSize={fittedFontSize}
                fill={TIER_TEXT_FILL.module_group}
                style={{ pointerEvents: 'none', userSelect: 'none' }}
              >
                {lines.map((line, index) => (
                  <tspan
                    key={line + index}
                    x="0"
                    dy={index === 0 ? `${-(lines.length - 1) * 0.55}em` : '1.1em'}
                  >
                    {line}
                  </tspan>
                ))}
              </text>
            </g>
          );
        })}
      </g>
    </svg>
  );
}
