import type { WidgetKind } from './types';
// El renderizador y los editores se añadirán por módulo, sin acoplarlos al blog.
export const widgetCatalog: Record<WidgetKind, { label: string; description: string }> = {
 music:{label:'Música',description:'Vinilo, canción y controles de reproducción.'},
 calendar:{label:'Calendario',description:'Fechas especiales y notas públicas.'},
 doll:{label:'Vestidor',description:'Personaje 2D y selección de outfits.'},
 note:{label:'Nota',description:'Un pequeño mensaje lateral.'}
};
