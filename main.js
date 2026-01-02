var table = document.getElementById("studentTable");
var form = document.getElementById("studentForm");

function add() {
    var name = document.getElementById("name").value;
    var age = document.getElementById("age").value;
    var course = document.getElementById("course").value;
    var email = document.getElementById("email").value;

    // Get selected gender
    var gender = "";
    var genderRadios = document.getElementsByName("gender");

    for (var i = 0; i < genderRadios.length; i++) {
        if (genderRadios[i].checked) {
            gender = genderRadios[i].value;
        }
    }

    // Add new row to the table
    var newRow = table.insertRow(-1);

    newRow.insertCell(0).innerHTML = name;
    newRow.insertCell(1).innerHTML = age;
    newRow.insertCell(2).innerHTML = course;
    newRow.insertCell(3).innerHTML = gender;
    newRow.insertCell(4).innerHTML = email;

    // Add Delete button
    newRow.insertCell(5).innerHTML =
        "<button onclick='deleteRow(event)' class='delete-btn'>Delete</button>";

    // Clear the form
    form.reset();
}

function deleteRow(event) {
    var row = event.target.parentElement.parentElement;
    row.remove();
}
