// Detail page: data entry is found by file name (pages_detail/publications/{category}/{id}.html)

// "IEEE · IEEE Transactions on Robotics, Vol. 3, No. 2, pp. 1-10"
function formatVenue(publication)
{
  const venue = publication.venue;
  if (!venue) return "";

  const volume = [
    venue.volume && `Vol. ${venue.volume}`,
    venue.number && `No. ${venue.number}`,
    venue.pages && `pp. ${venue.pages}`
  ].filter(Boolean).join(", ");

  const name = [venue.name, volume].filter(Boolean).join(", ");
  return [venue.publisher, name].filter(Boolean).join(" · ");
}

// "conference" | "journal" | "patent · filed"
function formatPublicationType(publication)
{
  const status = publication.patent?.status;
  return status ? `${publication.type} · ${status}` : publication.type;
}

function renderPublicationDetailFromCurrentPage()
{
  const publication = getCurrentItem("publications");
  if (!publication) return;

  setText("publication-eyebrow", `PUBLICATION · ${publication.category || ""} · ${publication.type || ""}`);
  setText("publication-year", formatMonth(publication.date));
  setHtml("publication-author", formatPeople(publication.authors));
  setText("publication-venue", formatVenue(publication));
  setText("publication-type", formatPublicationType(publication));

  renderItemDetail("publications", publication, "publication");
}
