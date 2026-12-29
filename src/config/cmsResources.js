import BarChartIcon from "@mui/icons-material/BarChart";
import CollectionsIcon from "@mui/icons-material/Collections";
import DesignServicesIcon from "@mui/icons-material/DesignServices";
import NumbersIcon from "@mui/icons-material/Numbers";
import { serviceIconOptions } from "./serviceIcons";

/**
 * Describes the CMS menu entry, list and form for each content type.
 * Field names match the backend: portfolio-backend/src/modules/content/content.resources.js
 * The header, hero, About Me and contact details are edited on the Profile page instead.
 *
 * articles: {
 *   label: "Articles",
 *   singular: "article",
 *   icon: ArticleIcon,                  // from @mui/icons-material
 *   title: (item) => item.title,
 *   subtitle: (item) => item.summary,
 *   fields: [{ name: "title", label: "Title", required: true }],
 * }
 *
 * field types: text | multiline | number | date | switch | list (one per line) | image | select (with options)
 */
export const cmsResources = {
  services: {
    label: "Services",
    singular: "service",
    icon: DesignServicesIcon,
    title: (item) => item.title,
    subtitle: (item) => item.description,
    fields: [
      { name: "title", label: "Title", required: true },
      { name: "description", label: "Description", type: "multiline", required: true, help: "The card shows the first three lines. Read more shows everything." },
      { name: "features", label: "Features", type: "list", help: "Shown under Read more." },
      { name: "icon", label: "Icon", type: "select", options: serviceIconOptions },
      { name: "imageUrl", label: "Your own icon", type: "image", help: "Optional. Replaces the icon chosen above." },
    ],
  },
  skills: {
    label: "Skills",
    singular: "skill",
    icon: BarChartIcon,
    title: (item) => item.name,
    subtitle: (item) => [item.category, item.level !== null && `${item.level}%`].filter(Boolean).join(" · "),
    fields: [
      { name: "name", label: "Name", required: true },
      { name: "level", label: "Level (0 to 100)", type: "number", help: "The length of the bar. Leave empty to show the name without a bar." },
      { name: "category", label: "Category", help: "Only shown here in the CMS." },
      { name: "imageUrl", label: "Image", type: "image", help: "Not shown on the site at the moment." },
    ],
  },
  projects: {
    label: "Portfolio",
    singular: "project",
    icon: CollectionsIcon,
    title: (item) => item.title,
    subtitle: (item) => [item.category, item.summary].filter(Boolean).join(" · "),
    fields: [
      { name: "title", label: "Title", required: true },
      { name: "category", label: "Category", help: "Shown above the title when the picture is hovered." },
      { name: "imageUrl", label: "Picture", type: "image", help: "Shown in its own proportions, so tall and wide pictures both work." },
      { name: "summary", label: "Summary", type: "multiline", required: true, help: "Shown under the large picture." },
      { name: "liveUrl", label: "Website link" },
      { name: "repoUrl", label: "Code link" },
    ],
  },
  stats: {
    label: "Counters",
    singular: "counter",
    icon: NumbersIcon,
    title: (item) => item.label,
    subtitle: (item) => String(item.value),
    fields: [
      { name: "label", label: "Label", required: true },
      { name: "value", label: "Number", type: "number", required: true },
    ],
  },
};
