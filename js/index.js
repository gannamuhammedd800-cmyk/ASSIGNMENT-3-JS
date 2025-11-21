
var bookmarkName = document.getElementById('bookmarkName');
var bookmarkURL = document.getElementById('bookmarkURL');
var tableContent = document.getElementById('tableContent');


var sites = [];


function addSite() {
    var site = {
        name: bookmarkName.value,
        url: bookmarkURL.value
    };

    sites.push(site);

    clearInputs();
    displaySites();
}


function clearInputs() {
    bookmarkName.value = "";
    bookmarkURL.value = "";
}


function displaySites() {
    var cartona = ``;

    for (var i = 0; i < sites.length; i++) {
        cartona += `
        <tr>
            <td>${i + 1}</td>
            <td>${sites[i].name}</td>
            <td>
                <a class="btn btn-success btn-sm" href="${sites[i].url}" target="_blank">Visit</a>
            </td>
            <td>
                <button class="btn btn-danger btn-sm" onclick="deleteSite(${i})">Delete</button>
            </td>
        </tr>`;
    }

    tableContent.innerHTML = cartona;
}


function deleteSite(index) {
    sites.splice(index, 1);
    displaySites();
}
