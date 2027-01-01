$("form.promo-form").on("submit", function(event){
  event.preventDefault()
  const formData = new FormData(event.target)
  const data = Object.fromEntries(formData)
  const store = JSON.parse(window.localStorage.getItem("promos")) || []
  store.push(data)

  window.localStorage.setItem("promos",(JSON.stringify(store)))
  window.location.reload()
})

const promoList = 
  JSON.parse(window.localStorage.getItem("promos")) || []

promoList.forEach((index) => {
  const tr = $("<tr>")
  const desc = index.description === ""
              ? "No description given"
              : index.description
              
      
  const discountType = index["discount-type"] === "percentage" 
              ? `${index.discount}% off`
              : `Rp.${Number(index.discount).toLocaleString("id-ID")} off`

  const limitDiscount = index["usage-limit"] === "" 
              ? "No usage limit"
              : `Limit ${index["usage-limit"]}`
  const minOrder = index["minimum-spend"] === ""
              ? "No minimum spend"
              : `Min. Rp.${Number(index["minimum-spend"].toLocaleString("id-ID"))}`
  const maxDiscount = index["max-discount"] === "" || "0"
              ? "No maximum discount"
              : `Max. Rp.${Number(index["max-discount"].toLocaleString("id-ID"))}`
  const validity = (index["valid-from"] === "" && index["valid-until"] === "") || index["valid-until"] === ""
              ? [
                $("<strong>").text("No expire"),
                  $("<span>").text(`Starts ${moment(index["valid-form"]).format("ddd,D MMM YYYY")}`)
              ]
              : 
                [
                  $("<strong>").text(`Until ${moment(index["valid-until"]).format("ddd,D MMM YYYY")}`),
                  $("<span>").text(`Starts ${moment(index["valid-form"]).format("ddd,D MMM YYYY")}`)
                ]
              

  $("tbody").prepend($(tr).append(
  
    $("<td>").append(
      $("<div>")
        .addClass("code-row")
        .append(
          $("<strong>").text(index.code),
          $("<span>")
            .addClass("status active")
            .append(
              $("<img>")
                .attr('src', '../asset/icons/icon-checklist-new.svg')
                .attr('alt', 'checked-icon'),
                "Active"
            )
        ),
        $("<p>").addClass("cell-note").text(desc)
      ),
    
    $("<td>").append(
      $("<div>")
        .addClass("stack")
        .append(
          $("<strong>").text(discountType),
          $("<span>").text(`${minOrder} • ${maxDiscount}`)
        )
    ),

    $("<td>").append(
      $("<div>")
        .addClass("stack")
        .append(validity)
    ),

     $("<td>").append(
      $("<div>")
        .addClass("stack")
        .append(
          $("<strong>").text("0 used"),
          $("<span>").text(limitDiscount)
        )
    ),

     $("<td>").append(
      $("<div>")
        .addClass("actions")
        .append(
          $("<a>")
            .attr('href', '#')
            .addClass("action neutral")
            .append(
              $("<img>")
                .attr('src', '../asset/icons/icon-edit.svg')
                .attr('alt', 'edit-icon'),
                "Edit"
            ),
          
            $("<a>")
            .attr('href', '#')
            .addClass("action neutral")
            .append(
              $("<img>")
                .attr('src', '../asset/icons/icon-active.svg')
                .attr('alt', 'active-icon'),
                "Active"
            ),

             $("<a>")
            .attr('href', '#')
            .addClass("action delete")
            .append(
              $("<img>")
                .attr('src', '../asset/icons/icon-delete-w.svg')
                .attr('alt', 'delete-icon'),
                "Delete"
            ),
        )
    ),
    
  ))
})

// console.log($("form.promo-form").on("submit"))