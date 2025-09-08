var bookmarName = document.getElementById('sitename');
var siteUrl = document.getElementById('urlweb');
var tableData = document.getElementById('tablebody')
var bookMarks = JSON.parse(localStorage.getItem("bookmarks")) || [];
display();

function addBook() {
    if (validate() && urlvali()) {
        var book = {
            name: bookmarName.value,
            url: siteUrl.value
        }
        if (book.name === "" || book.url === "") {
            alert('Enter The site Name and Url')
            return;
        }
        bookMarks.push(book);
        localStorage.setItem("bookmarks", JSON.stringify(bookMarks))

        console.log(bookMarks);
        display()
        clearForm()
    } 
    else {
        Swal.fire({
            html: `
    <div class="win-dots">
      <span></span><span></span><span></span>
    </div>
    <h2 class="pop-title">Site Name or Url is not valid, Please follow the rules below :</h2>
    <ul class="rules-list">
      <li><i class="fa-solid fa-circle-arrow-right"></i></i>Site name must Start With Capital Charcter & contain at least 3 characters</li>
      <li><i class="fa-solid fa-circle-arrow-right"></i>Site URL must be a valid one</li>
    </ul>
  `,
            showConfirmButton: false,
            showCancelButton: false,
            showCloseButton: true,
            allowOutsideClick: true,
            allowEscapeKey: true,
            width: 450,
            padding: '0',
            background: '#f5efffff',
            customClass: { popup: 'myAlert' }
          
        })
    }
}

function display() {
    var cartoona = ""
    for (var i = 0; i < bookMarks.length; i++) {
        cartoona += `
                <tr>
                    <td>${i + 1}</td>
                    <td>${bookMarks[i].name}</td>
                    <td><button id="vbtn" onclick="window.open('${bookMarks[i].url}','_blank')" class="rounded-2 px-3 py-2"><i class="fa-solid fa-eye"></i> Visit</button></td>
                    <td><button id="dbtn" onclick="deleteBook(${i})" class="py-2 rounded-2 px-4"><i class="fa-solid fa-trash-can"></i> Delete</button></td>
                </tr>
    `
    }
    tableData.innerHTML = cartoona;
}

function clearForm() {
    bookmarName.value = '';
    siteUrl.value = '';
    bookmarName.classList.remove('is-valid')
    siteUrl.classList.remove('is-valid')
}

function deleteBook(index) {

    bookMarks.splice(index, 1);
    localStorage.setItem("bookmarks", JSON.stringify(bookMarks))
    display()
}

function validate() {
    var regex = /^[A-Z][a-z]{3,15}$/
    if (regex.test(bookmarName.value)) {
        console.log("Tmam");
        bookmarName.classList.remove('is-invalid')
        bookmarName.classList.add('is-valid')
        return true
    } else {
        console.log("Msh Tmam");
        bookmarName.classList.remove('is-valid')
        bookmarName.classList.add("is-invalid")
        return false
    }

}


function urlvali() {
    var regex = /[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)/;
    if (regex.test(siteUrl.value)) {
        console.log('tmam')
        siteUrl.classList.remove('is-invalid')
        siteUrl.classList.add("is-valid")
        return true
    } else {
        console.log("Msh Tmam");
        siteUrl.classList.remove('is-valid')
        siteUrl.classList.add("is-invalid")
        return false
    }
}