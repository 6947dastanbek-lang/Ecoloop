console.log("Partners frontend javascript file");

$(function () {
    $(".partner-status").on("change", function (e) {
        const select = e.target,
            partnerStatus = select.value;
        axios
            .post("/admin/partner/edit", { _id: select.id, partnerStatus })
            .then(() => {
                select.dataset.status = partnerStatus;
                select.blur();
            })
            .catch((err) => {
                console.log(err);
                select.value = select.dataset.status;
                alert("Request update failed!");
            });
    });
});
