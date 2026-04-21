function checkVote() {
  let age = document.getElementById("age").value;
  let result = document.getElementById("result");

  if (age >= 18) {
    alert("You can vote")

    result.innerHTML = " You are eligible to vote!";
    result.style.color = "green";
  } 
  
  
  else {

    alert(" You cannot vote ")
    result.innerHTML = " Sorry! you are not eligible to vote.";
    result.style.color = "red";
  }
}
