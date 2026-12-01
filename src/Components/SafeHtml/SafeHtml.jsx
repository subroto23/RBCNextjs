import sanitizeHtml from "sanitize-html";

const OPTIONS = {
  allowedTags: [
    ...sanitizeHtml.defaults.allowedTags,
    "img", "iframe", "span", "u", "s", "sub", "sup", "font", "center", "figure", "figcaption", "video", "source",
  ],
  allowedAttributes: {
    "*": ["style", "class", "align", "dir", "title"],
    a: ["href", "name", "target", "rel"],
    img: ["src", "alt", "width", "height", "loading"],
    iframe: ["src", "width", "height", "allow", "allowfullscreen", "frameborder"],
    video: ["src", "controls", "width", "height", "poster"],
    source: ["src", "type"],
    td: ["colspan", "rowspan", "style"],
    th: ["colspan", "rowspan", "style"],
    font: ["color", "size", "face"],
    ol: ["start", "type"],
  },
  allowedSchemes: ["http", "https", "mailto", "tel", "data"],
  allowedSchemesByTag: { img: ["http", "https", "data"], iframe: ["https"] },
  allowedIframeHostnames: ["www.youtube.com", "youtube.com", "www.youtube-nocookie.com", "player.vimeo.com", "www.facebook.com", "drive.google.com"],
  allowedStyles: {
    "*": {
      color: [/^[#a-z0-9(),.\s%]+$/i],
      "background-color": [/^[#a-z0-9(),.\s%]+$/i],
      "text-align": [/^(left|right|center|justify)$/],
      "font-size": [/^\d+(\.\d+)?(px|em|rem|%)$/],
      "font-weight": [/^(normal|bold|\d{3})$/],
      "font-style": [/^(normal|italic)$/],
      "text-decoration": [/^[a-z\s-]+$/],
      margin: [/^[\d\s.a-z%-]+$/], "margin-top": [/^[\d.a-z%-]+$/], "margin-bottom": [/^[\d.a-z%-]+$/],
      padding: [/^[\d\s.a-z%-]+$/],
      border: [/^[#\w\s().,%-]+$/], "border-collapse": [/^(collapse|separate)$/],
      width: [/^\d+(\.\d+)?(px|%|em|rem)$/], height: [/^(auto|\d+(\.\d+)?(px|%|em|rem))$/],
      "line-height": [/^[\d.]+(px|em|rem|%)?$/],
      "font-family": [/^[\w\s'",-]+$/],
      "text-decoration-line": [/^[a-z\s-]+$/],
      "margin-left": [/^[\d.a-z%-]+$/], "margin-right": [/^[\d.a-z%-]+$/],
      "padding-left": [/^[\d.a-z%-]+$/],
      "max-width": [/^\d+(\.\d+)?(px|%|em|rem)$/],
      display: [/^(block|inline|inline-block)$/],
      "vertical-align": [/^(top|middle|bottom|baseline)$/],
    },
  },
  transformTags: {
    a: (tagName, attribs) => ({
      tagName,
      attribs: { ...attribs, rel: "noopener noreferrer nofollow", ...(attribs.target ? { target: "_blank" } : {}) },
    }),
  },
};

export const cleanHtml = (html) => sanitizeHtml(String(html || ""), OPTIONS);

/** Renders user-written HTML after removing scripts and event handlers. */
const SafeHtml = ({ html, className = "", as: Tag = "div" }) => (
  <Tag className={`rich-content ${className}`} dangerouslySetInnerHTML={{ __html: cleanHtml(html) }} />
);

export default SafeHtml;
