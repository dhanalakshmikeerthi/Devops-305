
document
    .getElementById("loanForm")
    .addEventListener("submit", async function (event) {

        event.preventDefault();

        const button =
            document.getElementById("predictBtn");

        button.disabled = true;
        button.innerText = "Analyzing Applicant...";


        // Collect the 14 features

        const data = {

            income:
                Number(document.getElementById("income").value),

            credit:
                Number(document.getElementById("credit").value),

            annuity:
                Number(document.getElementById("annuity").value),

            goods:
                Number(document.getElementById("goods").value),

            population:
                Number(document.getElementById("population").value),

            birth:
                Number(document.getElementById("birth").value),

            employed:
                Number(document.getElementById("employed").value),

            registration:
                Number(document.getElementById("registration").value),

            idpublish:
                Number(document.getElementById("idpublish").value),

            carage:
                Number(document.getElementById("carage").value),

            children:
                Number(document.getElementById("children").value),

            ext1:
                Number(document.getElementById("ext1").value),

            ext2:
                Number(document.getElementById("ext2").value),

            ext3:
                Number(document.getElementById("ext3").value)

        };


        try {

            /*
             * Send applicant data to Flask.
             *
             * Flask should have:
             *
             * POST /predict
             */

            const response = await fetch(
                "http://127.0.0.1:5000/predict",
                {

                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(data)

                }
            );


            const result =
                await response.json();


            if (!response.ok) {

                throw new Error(
                    result.error ||
                    "Prediction failed"
                );

            }


            /*
             * Expected Flask response:
             *
             * {
             *     "prediction": 0,
             *     "probability": 0.18
             * }
             *
             * prediction:
             * 0 = NON-DEFAULT
             * 1 = DEFAULT
             */

            showResult(
                result.prediction,
                result.probability
            );


        } catch (error) {

            alert(
                "Unable to connect to the ML model.\n\n" +
                "Please make sure your Python Flask backend is running."
            );

            console.error(error);

        }


        button.disabled = false;
        button.innerText = "Predict Loan Risk";

    });



/*
 * Display prediction result
 */

function showResult(prediction, probability) {

    const result =
        document.getElementById("result");

    const status =
        document.getElementById("resultStatus");

    const message =
        document.getElementById("resultMessage");

    const probabilityText =
        document.getElementById("probability");

    const progressBar =
        document.getElementById("progressBar");


    /*
     * Convert probability to percentage
     */

    let percentage =
        Number(probability) * 100;


    /*
     * Keep value between 0 and 100
     */

    percentage =
        Math.max(
            0,
            Math.min(100, percentage)
        );


    probabilityText.innerText =
        percentage.toFixed(2) + "%";


    progressBar.style.width =
        percentage + "%";


    /*
     * Prediction
     *
     * 0 = NON-DEFAULT
     * 1 = DEFAULT
     */

    if (Number(prediction) === 1) {

        status.innerText =
            "DEFAULT";

        status.style.color =
            "#dc2626";

        message.innerText =
            "The model predicts a higher possibility of loan repayment difficulty.";

        progressBar.style.background =
            "#dc2626";

    } else {

        status.innerText =
            "NON-DEFAULT";

        status.style.color =
            "#16a34a";

        message.innerText =
            "The model predicts a lower possibility of loan repayment difficulty.";

        progressBar.style.background =
            "#16a34a";

    }


    /*
     * Show result
     */

    result.style.display =
        "block";


    /*
     * Scroll to result
     */

    result.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}



/*
 * Reset form
 */

function resetForm() {

    document
        .getElementById("loanForm")
        .reset();


    document
        .getElementById("result")
        .style.display = "none";


    document
        .getElementById("progressBar")
        .style.width = "0%";


    document
        .getElementById("probability")
        .innerText = "0%";


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}

