function addShowtimeMovie() {
    $("form.showtime-field").on('submit', function (event) {
    event.preventDefault()
    const dataForm = new FormData(event.target)
    const dataMovie = Object.fromEntries(dataForm.entries())
    console.log(dataMovie)
  
    $("tbody").prepend(
      $("<tr>").append(
  
          // Movie column
          $("<td>").append(
              $("<div>").addClass("movie").append(
                  $("<img>")
                      .attr("src", "")
                      .attr("alt", "movie-banner"),
  
                  $("<div>").append(
                      $("<strong>").text(dataMovie.movie),
                      $("<span>").text(dataMovie.studio)
                  )
              )
          ),
  
          // Time column
          $("<td>").append(
              $("<div>").addClass("stack").append(
                  $("<strong>").text(dataMovie.time),
                  $("<span>").text(`${dataMovie.date} • Rp.${Number(dataMovie.price).toLocaleString("id-ID")}`)
              )
          ),
  
          // Occupancy column
          $("<td>").append(
              $("<div>").addClass("occupancy").append(
                  $("<span>").addClass("bar")
              )
          ),
  
          // Actions column
          $("<td>").append(
              $("<div>").addClass("actions").append(
  
                  // Edit button
                  $("<a>")
                      .attr("href", "#")
                      .addClass("action edit")
                      .append(
                          $("<svg>")
                              .attr("viewBox", "0 0 14 14")
                              .attr("aria-hidden", "true")
                              .append(
                                  $("<path>").attr(
                                      "d",
                                      "M9.6 2.1a1.3 1.3 0 0 1 1.84 1.84L4.9 10.48 2.5 11.1l.62-2.4z"
                                  ),
                                  $("<path>").attr(
                                      "d",
                                      "M8.6 3.1l1.84 1.84"
                                  )
                              ),
                          "Edit"
                      ),
  
                  // Delete button
                  $("<label>")
                      .attr("for", "delete-dialog-open")
                      .addClass("action delete")
                      .append(
                          $("<img>")
                              .attr("src", "../asset/icons/icon-delete.svg")
                              .attr("alt", ""),
                          "Delete"
                      )
              )
          )
      )
  )
  
    window.alert("Succesfully Add Schedule Movie!!!")
  
  })
}

function deleteShowtimeMovie() {
  let selected
  const closeDialog = $("#showtime-dialog-close")

  // The row's Delete label ticks #delete-dialog-open, which shows the overlay through CSS.
  $(".actions .delete").on('click', function(event) {
    selected = $(event.target).closest("tr")
  })

  // Delete
  $(".showtime-confirm-delete").on('click', function() {
    if (!selected) return
    selected.remove()
    selected = null

    closeDialog.prop("checked", true)
  })
  //Cancel
  $(".delete-confirm .showtime-cancel").on('click', function() {
    closeDialog.prop("checked", true)
    selected = null
  })
}

addShowtimeMovie()
deleteShowtimeMovie()
