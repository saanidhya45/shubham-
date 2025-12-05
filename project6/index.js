const calculateFormEl = document.getElementById("calculateForm");
const inputDisplay = document.getElementById("result");

const calculatePercentage = (event) => {
  event.preventDefault();

  const maxMarks = 400;
  const formdata = new FormData(calculateFormEl);

  const data = {};
  formdata.forEach((value, key) => {
    data[key] = +value;
  });

  const totalMarks = data.maths + data.english + data.science + data.hindi;
  const percentage = (totalMarks / maxMarks) * 100;

  inputDisplay.innerText = `You got ${totalMarks} out of ${maxMarks} and scored ${percentage.toFixed(2)}%`;
};
