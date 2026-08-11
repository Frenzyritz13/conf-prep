import type { Entity, EntityKind } from '../../lib/api/types';

/**
 * Talks mention things at very different levels — languages, frameworks, products,
 * specs, concepts, vendors. Flattening them into one list makes the selector unusable,
 * so the UI groups by kind.
 */
export const FACET_ORDER: EntityKind[] = [
  'framework',
  'product',
  'language',
  'spec',
  'concept',
  'vendor',
];

export const FACET_LABEL: Record<EntityKind, string> = {
  framework: 'Frameworks',
  product: 'Products',
  language: 'Languages',
  spec: 'Specs & protocols',
  concept: 'Concepts',
  vendor: 'Vendors',
};

/** Groups entities by kind, ordered by centrality so the important ones surface first. */
export function groupByFacet(entities: Entity[]): Array<{ kind: EntityKind; items: Entity[] }> {
  return FACET_ORDER.map((kind) => ({
    kind,
    items: entities
      .filter((e) => e.kind === kind)
      .sort((a, b) => b.centrality - a.centrality),
  })).filter((g) => g.items.length > 0);
}
