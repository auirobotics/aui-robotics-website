import { site } from '../content';
export const clubEmail = site.email;
export const mailLink = (subject) => `mailto:${clubEmail}?subject=${encodeURIComponent(subject)}`;
export const assetUrl = (path) => `${import.meta.env.BASE_URL}${path}`;
export const navigation = site.navigation.map(({ id, label, href }) => [id, label, href]);
export const projectPath = (slug) => `${import.meta.env.BASE_URL}projects/${slug}/`;
export const postPath = (slug) => `${import.meta.env.BASE_URL}blog/${slug}/`;
// Section anchors exist only on the home page; from a project or journal page they lead back to it.
export const sectionHref = (id) => `${window.location.pathname === import.meta.env.BASE_URL ? '' : import.meta.env.BASE_URL}#${id}`;
