export type WidgetKind = 'music' | 'calendar' | 'doll' | 'note';
export type WidgetConfig = { id: string; kind: WidgetKind; title: string; enabled: boolean };
export type Attachment = { name: string; url: string; type: string };
export type Post = { id: string; title: string; category: string; date: string; body: string; attachments: Attachment[] };
export type CalendarEvent = { id: string; date: string; title: string; note: string };
export type SiteState = { background: string; backgrounds: {id:string;name:string;url:string}[]; posts: Post[]; events: CalendarEvent[]; widgets: WidgetConfig[]; music: { title: string; artist: string; url: string }; note: string };
