// ==============================
// DATA
// ==============================

let students =
    JSON.parse(
        localStorage.getItem("students")
    ) || [
        {
            id: 1,
            name: "قوتابی تاقیکردنەوە",
            username: "student",
            password: "1234",
            stage: "1"
        }
    ];


let lessons =
    JSON.parse(
        localStorage.getItem("lessons")
    ) || [
        {
            id: 1,
            name: "Database",
            teacher: "مامۆستا سۆران",
            stage: "1",
            day: "شەممە",
            time: "10:00"
        }
    ];


// ==============================
// SAVE
// ==============================

function save() {

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );

    localStorage.setItem(
        "lessons",
        JSON.stringify(lessons)
    );
}


// ==============================
// LOGIN
// ==============================

function login() {

    const username =
        document
        .getElementById("username")
        .value
        .trim();

    const password =
        document
        .getElementById("password")
        .value;


    // ADMIN

    if (
        username === "admin" &&
        password === "admin123"
    ) {

        localStorage.setItem(
            "user",
            JSON.stringify({
                role: "admin",
                name: "بەڕێوەبەر"
            })
        );

        openApp();

        return;
    }


    // STUDENT

    const student =
        students.find(
            s =>
                s.username === username &&
                s.password === password
        );


    if (!student) {

        document
        .getElementById("loginError")
        .innerText =
        "Username یان Password هەڵەیە.";

        return;
    }


    localStorage.setItem(
        "user",
        JSON.stringify({
            role: "student",
            name: student.name,
            stage: student.stage
        })
    );


    openApp();
}


// ==============================
// OPEN APP
// ==============================

function openApp() {

    document
        .getElementById("loginPage")
        .classList
        .add("hidden");


    document
        .getElementById("app")
        .classList
        .remove("hidden");


    const user =
        JSON.parse(
            localStorage.getItem("user")
        );


    document
        .getElementById("welcome")
        .innerText =
        user.name;


    if (user.role === "admin") {

        document
            .getElementById("studentPage")
            .classList
            .add("hidden");

        document
            .getElementById("adminPage")
            .classList
            .remove("hidden");

        renderLessons();
        renderStudents();

    } else {

        document
            .getElementById("adminPage")
            .classList
            .add("hidden");

        document
            .getElementById("studentPage")
            .classList
            .remove("hidden");

        renderStudent();
    }
}


// ==============================
// STUDENT
// ==============================

function renderStudent() {

    const user =
        JSON.parse(
            localStorage.getItem("user")
        );


    document
        .getElementById("studentStage")
        .innerText =
        stageName(user.stage);


    const box =
        document.getElementById(
            "studentLessons"
        );


    box.innerHTML = "";


    const myLessons =
        lessons.filter(
            lesson =>
                lesson.stage === user.stage
        );


    myLessons.forEach(
        lesson => {

            box.innerHTML += `

                <div class="lesson">

                    <h3>
                        📚 ${lesson.name}
                    </h3>

                    <p>
                        👨‍🏫
                        ${lesson.teacher}
                    </p>

                    <p>
                        📅
                        ${lesson.day}
                    </p>

                    <p>
                        ⏰
                        ${lesson.time}
                    </p>

                </div>

            `;
        }
    );
}


// ==============================
// ADD LESSON
// ==============================

function addLesson() {

    const name =
        document
        .getElementById("lessonName")
        .value
        .trim();

    const teacher =
        document
        .getElementById("teacherName")
        .value
        .trim();

    const stage =
        document
        .getElementById("lessonStage")
        .value;

    const day =
        document
        .getElementById("lessonDay")
        .value;

    const time =
        document
        .getElementById("lessonTime")
        .value;


    if (!name || !teacher || !time) {

        alert(
            "تکایە هەموو زانیارییەکان پڕ بکەرەوە."
        );

        return;
    }


    lessons.push({

        id: Date.now(),

        name,
        teacher,
        stage,
        day,
        time

    });


    save();

    renderLessons();

    alert(
        "وانەکە زیاد کرا ✅"
    );
}


// ==============================
// SHOW LESSONS
// ==============================

function renderLessons() {

    const box =
        document.getElementById(
            "adminLessons"
        );


    box.innerHTML = "";


    lessons.forEach(
        lesson => {

            box.innerHTML += `

                <div class="adminItem">

                    <h3>
                        📚 ${lesson.name}
                    </h3>

                    <p>
                        👨‍🏫 ${lesson.teacher}
                    </p>

                    <p>
                        🏫 ${stageName(
                            lesson.stage
                        )}
                    </p>

                    <p>
                        📅 ${lesson.day}
                    </p>

                    <p>
                        ⏰ ${lesson.time}
                    </p>

                    <button
                        class="delete"
                        onclick="
                        deleteLesson(
                            ${lesson.id}
                        )">
                        🗑️ سڕینەوە
                    </button>

                </div>

            `;
        }
    );
}


// ==============================
// DELETE LESSON
// ==============================

function deleteLesson(id) {

    lessons =
        lessons.filter(
            lesson =>
                lesson.id !== id
        );


    save();

    renderLessons();
}


// ==============================
// ADD STUDENT
// ==============================

function addStudent() {

    const name =
        document
        .getElementById("studentName")
        .value
        .trim();

    const username =
        document
        .getElementById("studentUsername")
        .value
        .trim();

    const password =
        document
        .getElementById("studentPassword")
        .value;

    const stage =
        document
        .getElementById("studentStage")
        .value;


    if (!name || !username || !password) {

        alert(
            "تکایە هەموو خانەکان پڕ بکەرەوە."
        );

        return;
    }


    students.push({

        id: Date.now(),

        name,
        username,
        password,
        stage

    });


    save();

    renderStudents();

    alert(
        "قوتابی زیاد کرا ✅"
    );
}


// ==============================
// STUDENTS
// ==============================

function renderStudents() {

    const box =
        document.getElementById(
            "adminStudents"
        );


    box.innerHTML = "";


    students.forEach(
        student => {

            box.innerHTML += `

                <div class="studentItem">

                    <h3>
                        👨‍🎓
                        ${student.name}
                    </h3>

                    <p>
                        Username:
                        ${student.username}
                    </p>

                    <p>
                        ${stageName(
                            student.stage
                        )}
                    </p>

                    <button
                        class="delete"
                        onclick="
                        deleteStudent(
                            ${student.id}
                        )">
                        🗑️ سڕینەوە
                    </button>

                </div>

            `;
        }
    );
}


// ==============================
// DELETE STUDENT
// ==============================

function deleteStudent(id) {

    students =
        students.filter(
            student =>
                student.id !== id
        );


    save();

    renderStudents();
}


// ==============================
// STAGE
// ==============================

function stageName(stage) {

    const stages = {

        "1": "قۆناغی یەکەم",
        "2": "قۆناغی دووەم",
        "3": "قۆناغی سێیەم",
        "4": "قۆناغی چوارەم",
        "5": "قۆناغی پێنجەم"

    };

    return stages[stage];
}


// ==============================
// ADMIN MENU
// ==============================

function showSection(section) {

    document
        .getElementById("lessonsSection")
        .classList
        .add("hidden");

    document
        .getElementById("studentsSection")
        .classList
        .add("hidden");


    document
        .getElementById(
            section + "Section"
        )
        .classList
        .remove("hidden");
}


// ==============================
// NOTIFICATION PERMISSION
// ==============================

async function enableNotifications() {

    if (!("Notification" in window)) {

        alert(
            "ئەم ئامێرە پشتگیری Notification ناکات."
        );

        return;
    }


    const permission =
        await Notification.requestPermission();


    if (permission === "granted") {

        alert(
            "🔔 ئاگادارییەکان ڕێگەپێدراون."
        );

    } else {

        alert(
            "ئاگادارییەکان ڕێگەپێنەدراون."
        );
    }
}


// ==============================
// SERVICE WORKER
// ==============================

if (
    "serviceWorker" in navigator
) {

    window.addEventListener(
        "load",
        () => {

            navigator.serviceWorker
                .register("sw.js")
                .then(
                    registration => {

                        console.log(
                            "Service Worker OK",
                            registration
                        );

                    }
                )
                .catch(
                    error => {

                        console.error(
                            "SW Error:",
                            error
                        );

                    }
                );

        }
    );
}


// ==============================
// LOGOUT
// ==============================

function logout() {

    localStorage.removeItem("user");

    location.reload();
}


// ==============================
// AUTO LOGIN
// ==============================

window.addEventListener(
    "load",
    () => {

        if (
            localStorage.getItem("user")
        ) {

            openApp();

        }

    }
);
