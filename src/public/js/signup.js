console.log("Signup frontend javascript file");

$(function () {
    const fileTarget = $(".file-box .upload-hidden");

    let filename;
    fileTarget.on("change", function () {
        if (window.FileReader) {
            const uploadFile = $(this)[0].files[0];
            if (!uploadFile) return;
            const fileType = uploadFile["type"],
                validImageType = ["image/jpg", "image/jpeg", "image/png"];
            if (!validImageType.includes(fileType)) {
                alert("Please insert only jpeg, jpg and png!");
            } else {
                $(".upload-img-frame")
                    .attr("src", URL.createObjectURL(uploadFile))
                    .addClass("Success");
                filename = uploadFile.name;
            }
            $(this).siblings(".upload-name").val(filename);
        }
    });
});

function validateSignupForm() {
    console.log("Executed validateSignupForm");

    const memberNick = $(".member-nick").val(),
        memberPhone = $(".member-phone").val(),
        memberPassword = $(".member-password").val(),
        confirmPassword = $(".confirm-password").val();

    if (
        memberNick === "" ||
        memberPhone === "" ||
        memberPassword === "" ||
        confirmPassword === ""
    ) {
        alert("Please insert all required inputs");
        return false;
    }

    if (memberPassword !== confirmPassword) {
        alert("Password is not matched, Please check");
        return false;
    }

    const memberImage = $(".member-image").get(0)?.files[0]?.name
        ? $(".member-image").get(0)?.files[0]?.name
        : null;
    if (!memberImage) {
        alert("Please insert store image!");
        return false;
    }
}
