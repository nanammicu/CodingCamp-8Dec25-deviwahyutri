const taskDatabase = [
    {task: "Mindfull Routine", status: "Selesai"},
    {task: "EMOTIONAL MANAGEMENT", status: "Selesai"}
];

let selectedTask = null;
let selectedStatus = null;

function searchTask () {
    const keyword = document.getElementById("searchBox").value.toLowerCase();
    const resultBox = document.getElementById("filterResult");
    if(!keyword) {
        resultBox.innerHTML = "";
        return;
    }
    const results = taskDatabase.filter(item =>
        item.task.toLowerCase().includes(keyword)
    );
    
    if (results.length === 0) {
        resultBox.innerHTML = "<p>No tasks found</p>";
        return;
    }

    /*utk tampilan pilihannya*/
    resultBox.innerHTML = results
    .map(item => `
        <div class = "results-item" onclick="selectTask('${item.task}','${item.status}')">
        ${item.task} <span class="tag">${item.status}</span>
        </div>
    `)
    .join("");
}

function selectTask(task, status) {
    selectedTask = task;
    selectedStatus = status;
    document.getElementById("searchBox").value = task;
    document.getElementById("filterResult").innerHTML="";
}

function addTask(event) {
    event.preventDefault();
    const activity = document.getElementById('activityInput').value;
    const dueDate = document.querySelector('input[type="date"]').value;
    const emptyRow = document.getElementById("emptyRow");
    
    if (emptyRow) {
        emptyRow.remove();
    }
    if (!selectedTask) {
        alert("Pilih task terlebih dahulu melalui search box!");
        return;
    }
    if (!activity || !dueDate) {
        alert("Isi aktivitas dan tanggal terlebih dahulu!");
        return;
    }
    const table = document.getElementById("tasklist");

    table.innerHTML += `
    <tr>
        <td>${selectedTask}</td>
        <td>${dueDate}</td>
        <td>${selectedStatus}</td>
        <td>${activity}</td>
    </tr>
    `;

    //untuk reset input
    document.querySelector('input[placeholder="Add your activities"]').value="";
    document.querySelector('input[type="date"]').value="";
}

//fungsi utk DELETE ALL
function deleteAll() {
    document.getElementById("tasklist").innerHTML = `
    <tr>
    <td colspan="4" style="text-align:center; padding: 25px;">No tasks found</td>
    </tr>
    `;
}
//agar kalau tabel terisi, maka tulisan "No Task Found" hilang
if (table.children.length === 1 && table.children[0].innerText.includes("No tasks found")) {
    table.innerHTML = "";
}

function escapeHtml(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}

