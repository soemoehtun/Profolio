export const projects = [
  {
    id: 1,
    name: 'Engineering Parameter Creator',
    desc: 'Create engineering parameters for radio network planning.',
    cats: ['Map Tools'],
    url: 'https://engineering-parameter-creator.vercel.app/',
    github: 'https://github.com/soemoehtun/Engineering-Parameter-Creator',
    thumb: 'Assets/Tools Thumbnail/Cell File Creator.webp',
  },
  {
    id: 2,
    name: 'Sector to Site Distance Calculator',
    desc: 'Calculate the distance from a sector antenna to a target site.',
    cats: ['Map Tools'],
    url: 'https://sector-to-site-distance-calculator.vercel.app/',
    github: 'https://github.com/soemoehtun/Sector-To-Site-Distance-Calculator',
    thumb: 'Assets/Tools Thumbnail/Sector To Site Distance.webp',
  },
  {
    id: 3,
    name: 'Point File Creator',
    desc: 'Create and style GIS point layers from CSV, Excel, or spatial files and export directly to KML/KMZ.',
    cats: ['Map Tools'],
    url: 'https://point-file-creator.vercel.app/',
    github: 'https://github.com/soemoehtun/Point-File-Creator',
    thumb: 'Assets/Tools Thumbnail/Point File Creator.webp',
  },
];

export const projectCategories = [
  'All',
  ...new Set(projects.flatMap((project) => project.cats)),
];
