let CustomerList = JSON.parse(localStorage.getItem("customers")) || [];


function addCustomerOnAction() {
    alert("Add Customer button clicked!");

   let customer = {
        id: document.getElementById("customerId").value,
        name: document.getElementById("customerName").value,
        address: document.getElementById("customerAddress").value,
        age: document.getElementById("customerAge").value,
       
    };
    CustomerList.push(customer);
    localStorage.setItem("customers", JSON.stringify(CustomerList));
}

function SearchCustomerOnAction() {
    alert("Search Customer button clicked!");
    let searchId = document.getElementById("customerId").value;

    let customer = CustomerList.find(customer => customer.id === searchId);
    if (customer) {
        document.getElementById("customerName").value = customer.name;
        document.getElementById("customerAddress").value = customer.address;
        document.getElementById("customerAge").value = customer.age;
    } else {
        alert("Customer not found!");
    }

} 

function UpdateCustomerOnAction() {
    alert("Update Customer button clicked!");
    let updateId = document.getElementById("customerId").value;
    let customer = CustomerList.find(customer => customer.id === updateId);
    if (customer) {
        customer.name = document.getElementById("customerName").value;
        customer.address = document.getElementById("customerAddress").value;
        customer.age = document.getElementById("customerAge").value;
        localStorage.setItem("customers", JSON.stringify(CustomerList));
        alert("Customer updated successfully!");
    } else {
        alert("Customer not found!");
    }
}

function DeleteCustomerOnAction() {
    alert("Delete Customer button clicked!");
    let deleteId = document.getElementById("customerId").value;
    let index = CustomerList.findIndex(customer => customer.id === deleteId);

    if (index !== -1) {
        CustomerList.splice(index, 1);
        localStorage.setItem("customers", JSON.stringify(CustomerList));
        alert("Customer deleted successfully!");
    } else {
        alert("Customer not found!");
    }
}

function ClearCustomerOnAction() {
    localStorage.clear();

}

function LoadCustomerOnAction() {
    alert("Load Table");

    let tableBody = "";
    CustomerList.forEach(function (customer) {
        tableBody += `
        <tr>
            <td>${customer.id}</td>
            <td>${customer.name}</td>
            <td>${customer.address}</td>
            <td>${customer.age}</td>
        </tr>`;
    });
    document.getElementById("customerTableBody").innerHTML = tableBody;
}