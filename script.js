
function send_to_backend(file_content) {
  return fetch("http://localhost:3000/api", {
    method: "POST",
    headers: { "Content-Type": "text/plain" },
    body: file_content 
  })
    .then(res => res.json())
}


function analyze_text_file()
{

  const filename = $("#file_input")[0].files[0];
  if (filename)
    console.log(filename)

  const read = new FileReader();
  read.onload = function(event)
  {
      const file_content = event.target.result;
      send_to_backend(file_content).then(response => {
        $("#analyze_result").html(`vowels number: ${response.vowels_num}<br>consonants number ${response.consonants_num}`);
      });

    }

  read.readAsText(filename)
}



const anlyze_text_button = $("#analyze")[0];
const calculate_bmi_button = $("#calculate_bmi")[0];

anlyze_text_button.addEventListener("click", () => {
  analyze_text_file();
});

calculate_bmi_button.addEventListener("click", () => {

  let weight = $("#weight").val();
  let feet = $("#feet").val();
  let inches = Number($("#inches").val());

  let weight_kg = parseFloat(0.45359237) * weight;
  let height_m = (feet * 12 + inches) * 0.0254;
  let bmi_result = weight_kg / (Math.pow(height_m, 2));

  let categories = ["Underweight", "Healthy Weight", "Overweight", "Obesity"];
  let result_index = (bmi_result > 18.5) + (bmi_result > 25) + (bmi_result > 30);

  $("#bmi_result").text(`bmi = ${bmi_result.toFixed(4)}: ${categories[result_index]}`);

});

