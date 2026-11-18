// Detail page: data entry is found by file name (pages_detail/publications/{category}/{id}.html)
function formatVenue(venue)
{
  if (!venue) return "";

  const name = venue.full ? `${venue.full} (${venue.short})` : venue.short;
  const volume = [
    venue.volume && `Vol. ${venue.volume}`,
    venue.number && `No. ${venue.number}`,
    venue.pages && `pp. ${venue.pages}`
  ].filter(Boolean).join(", ");

  return volume ? `${name}, ${volume}` : name;
}

function renderPublicationDetailFromCurrentPage()
{
  const publication = getCurrentItem("publications");
  if (!publication) return;

  setText("publication-eyebrow", `PUBLICATION · ${publication.category || ""} · ${publication.type || ""}`);
  setText("publication-year", formatMonth(publication.date));
  setHtml("publication-author", formatPeople(publication.authors));
  setText("publication-venue", formatVenue(publication.venue));
  setText("publication-type", publication.status === "published" ? publication.type : `${publication.type} · ${publication.status}`);

  renderItemDetail("publications", publication, "publication");
}
