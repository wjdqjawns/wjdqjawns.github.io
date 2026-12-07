/*
File Name: ./scripts/render_media.js
Description:
  Renders pages/media.html from DB.media: newest first, one block per year,
  each item as a card whose title links to the external article / video.
*/

const MEDIA_TYPE_LABEL = {
  news: "News",
  magazine: "Magazine",
  tv: "TV",
  youtube: "YouTube",
  other: "Other",
};

function mediaMeta(media)
{
  return [MEDIA_TYPE_LABEL[media.type] || media.type, media.source, formatMonth(media.date)];
}

async function renderMedia()
{
  const container = document.getElementById("media-container");
  if (!container) return;

  const items = sortByDateDesc(getVisibleItems("media"));

  // group by year, keeping newest-first order
  const years = [...new Set(items.map(item => item.date.slice(0, 4)))];

  for (const year of years)
  {
    const { element, body } = await createBlock({ title: year });
    await appendCards(body, "media", items.filter(item => item.date.startsWith(year)), mediaMeta, item => item.url);
    container.appendChild(element);
  }
}

document.addEventListener("DOMContentLoaded", renderMedia);