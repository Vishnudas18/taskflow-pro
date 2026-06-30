<script setup>
import { ref, watch } from "vue";
import BaseButton from "../components/BaseButton.vue";

/* -------------------------
   Settings State
--------------------------*/

const username = ref(
  localStorage.getItem("username") || "Vishnudas P"
);

const email = ref(
  localStorage.getItem("email") || "vishnudas@example.com"
);

const darkMode = ref(
  JSON.parse(localStorage.getItem("darkMode")) || false
);

const emailNotification = ref(
  JSON.parse(localStorage.getItem("emailNotification")) ?? true
);

const desktopNotification = ref(
  JSON.parse(localStorage.getItem("desktopNotification")) ?? false
);

const language = ref(
  localStorage.getItem("language") || "English"
);

/* -------------------------
   Auto Save
--------------------------*/

watch(username, value => {
  localStorage.setItem("username", value);
});

watch(email, value => {
  localStorage.setItem("email", value);
});

watch(darkMode, value => {
  localStorage.setItem(
    "darkMode",
    JSON.stringify(value)
  );
});

watch(emailNotification, value => {
  localStorage.setItem(
    "emailNotification",
    JSON.stringify(value)
  );
});

watch(desktopNotification, value => {
  localStorage.setItem(
    "desktopNotification",
    JSON.stringify(value)
  );
});

watch(language, value => {
  localStorage.setItem("language", value);
});

/* -------------------------
   Export Tasks
--------------------------*/

const exportTasks = () => {

  const tasks =
    JSON.parse(localStorage.getItem("tasks")) || [];

  const blob = new Blob(
    [JSON.stringify(tasks, null, 2)],
    {
      type: "application/json",
    }
  );

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;

  link.download = "tasks.json";

  link.click();

  URL.revokeObjectURL(url);
};

/* -------------------------
   Clear Tasks
--------------------------*/

const clearTasks = () => {

  if(confirm("Delete all tasks?")){

      localStorage.removeItem("tasks");

      location.reload();

  }

};
</script>

<template>
<section class="settings-page">
    <header class="page-header">
        <div>
            <p class="subtitle">Settings</p>
            <h1>Application Settings</h1>
            <p>
                Manage profile details, preferences, notifications, and data
                controls from one clean workspace.
            </p>
        </div>

        <div class="header-meta">
            <span>Saved locally</span>
            <span>TaskFlow Pro</span>
        </div>
    </header>

    <div class="settings-layout">
        <div class="settings-column">
            <div class="card">
                <h2>👤 Profile</h2>

                <div class="field-group">
                    <label for="username">Full Name</label>
                    <input
                        id="username"
                        v-model="username"
                        placeholder="Full Name"
                    />
                </div>

                <div class="field-group">
                    <label for="email">Email Address</label>
                    <input
                        id="email"
                        v-model="email"
                        placeholder="Email"
                    />
                </div>
            </div>

            <div class="card">
                <h2>🔔 Notifications</h2>

                <label class="toggle-row">
                    <span>
                        <strong>Email Notifications</strong>
                        <small>Receive task updates and reminders by email.</small>
                    </span>

                    <input
                        type="checkbox"
                        v-model="emailNotification"
                    >
                </label>

                <label class="toggle-row">
                    <span>
                        <strong>Desktop Notifications</strong>
                        <small>Show alerts inside the browser when tasks change.</small>
                    </span>

                    <input
                        type="checkbox"
                        v-model="desktopNotification"
                    >
                </label>
            </div>
        </div>

        <div class="settings-column">
            <div class="card">
                <h2>🎨 Appearance</h2>

                <label class="toggle-row">
                    <span>
                        <strong>Dark Mode</strong>
                        <small>Switch the interface to a darker visual theme.</small>
                    </span>

                    <input
                        type="checkbox"
                        v-model="darkMode"
                    >
                </label>
            </div>

            <div class="card">
                <h2>🌍 Language</h2>

                <div class="field-group compact">
                    <label for="language">Preferred Language</label>

                    <select
                        id="language"
                        v-model="language"
                    >
                        <option>English</option>
                        <option>Malayalam</option>
                        <option>Hindi</option>
                    </select>
                </div>
            </div>

            <div class="card">
                <h2>💾 Data</h2>

                <p class="card-note">
                    Export your task data or clear the saved list from this device.
                </p>

                <div class="actions">
                    <BaseButton
                        @click="exportTasks"
                    >
                        Export Tasks
                    </BaseButton>

                    <BaseButton
                        variant="danger"
                        @click="clearTasks"
                    >
                        Clear Tasks
                    </BaseButton>
                </div>
            </div>

            <div class="card">
                <h2>ℹ️ About</h2>

                <div class="about-list">
                    <div>
                        <span>Application</span>
                        <strong>TaskFlow Pro</strong>
                    </div>

                    <div>
                        <span>Version</span>
                        <strong>1.0.0</strong>
                    </div>

                    <div>
                        <span>Developer</span>
                        <strong>Vishnudas P</strong>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

</template>

<style scoped>

.settings-page{
    max-width:1180px;
    margin:0 auto;
    padding:8px 0 28px;
    display:grid;
    gap:22px;
    color:#0f172a;

}

.page-header{
    grid-column:1 / -1;
    display:flex;
    justify-content:space-between;
    gap:16px;
    align-items:flex-end;
    padding:4px 2px 18px;
    border-bottom:1px solid #e2e8f0;

}

.page-header h1{
    margin:8px 0 10px;
    font-size:32px;
    line-height:1.15;
    color:#0f172a;
    letter-spacing:-0.03em;

}

.page-header p{
    margin:0;
    max-width:700px;
    color:#64748b;
    line-height:1.7;
}

.header-meta{
    display:flex;
    flex-direction:column;
    align-items:flex-end;
    gap:8px;
    color:#64748b;
    font-size:13px;
    white-space:nowrap;
}

.subtitle{
    color:#2563eb;
    font-weight:700;
    letter-spacing:.08em;
    text-transform:uppercase;
    font-size:12px;
    margin:0;

}

.settings-layout{
    display:grid;
    grid-template-columns:minmax(0,1fr) minmax(0,1fr);
    gap:20px;
}

.settings-column{
    display:grid;
    gap:20px;
    min-width:0;
}

.card{
    background:#fff;
    border:1px solid #e2e8f0;
    border-radius:20px;
    padding:24px;
    box-shadow:0 10px 30px rgba(15,23,42,.06);
    color:#0f172a;
    transition:transform .2s ease, box-shadow .2s ease, border-color .2s ease;
    min-width:0;

}

.card:hover{
    transform:translateY(-2px);
    box-shadow:0 16px 36px rgba(15,23,42,.08);
    border-color:#cbd5e1;
}

.card h2{
    margin:0 0 18px;
    font-size:18px;
    font-weight:700;
    color:#0f172a;
    letter-spacing:-0.02em;

}

.field-group{
    display:grid;
    gap:8px;
    margin-bottom:14px;
}

.field-group.compact{
    margin-bottom:0;
}

.field-group label,
.toggle-row strong,
.about-list strong{
    font-size:14px;
    font-weight:600;
    color:#334155;
}

.field-group label{
    color:#334155;
}

.card input,
.card select{

    width:100%;
    padding:13px 15px;
    margin:0;
    border-radius:12px;
    border:1px solid #cbd5e1;
    background:#f8fafc;
    font-size:15px;
    color:#0f172a;
    outline:none;
    transition:border-color .2s ease, box-shadow .2s ease, background .2s ease;
    box-sizing:border-box;
    min-width:0;
    line-height:1.4;

}

.card input::placeholder{
    color:#94a3b8;
}

.card input:focus,
.card select:focus{
    border-color:#2563eb;
    background:#fff;
    box-shadow:0 0 0 4px rgba(37,99,235,.1);
}

.card label{

    cursor:pointer;

}

.toggle-row{
    display:flex;
    align-items:center;
    justify-content:space-between;
    gap:18px;
    padding:14px 16px;
    margin-bottom:12px;
    border-radius:14px;
    background:#f8fafc;
    border:1px solid #e2e8f0;
    min-width:0;
}

.toggle-row span{
    display:grid;
    gap:4px;
    min-width:0;
}

.toggle-row small{
    color:#64748b;
    line-height:1.5;
    font-size:13px;
}

.toggle-row input[type="checkbox"]{
    width:18px;
    height:18px;
    margin:0;
    accent-color:#2563eb;
    flex-shrink:0;
}

.card-note{
    margin:0 0 16px;
    color:#64748b;
    line-height:1.7;
    font-size:14px;
}

.actions{

    display:flex;
    gap:12px;
    flex-wrap:wrap;
    margin-top:4px;

}

.actions :deep(button){
    min-width:160px;
}

@media(min-width:980px){
    .card:first-child,
    .card:nth-child(2){
        min-height:100%;
    }
}

@media(max-width:768px){

.settings-page{
    gap:16px;
}

.page-header{
    flex-direction:column;
    align-items:flex-start;
    padding:4px 0 16px;
}

.page-header h1{
    font-size:28px;
}

.header-meta{
    align-items:flex-start;
    white-space:normal;
}

.settings-layout{
    grid-template-columns:1fr;
}

.card{
    padding:20px;
}

.toggle-row{
    align-items:flex-start;
}

.actions{

    flex-direction:column;

}

.actions :deep(button){
    width:100%;
    min-width:0;

}

}

</style>