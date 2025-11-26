<template>
  <div class="auth-container">
    <!-- Форма авторизации -->
    <div v-if="!isAuthenticated && !showRegisterForm" class="auth-form">
      <h1>Авторизация</h1>
      <form @submit.prevent="handleLogin">
        <div class="form-group">
          <label for="login">Логин или E-mail</label>
          <input
              id="login"
              v-model="loginForm.loginOrEmail"
              type="text"
              required
          />
        </div>
        <div class="form-group">
          <label for="password">Пароль</label>
          <input
              id="password"
              v-model="loginForm.password"
              type="password"
              required
          />
        </div>
        <button type="submit" class="btn-primary">Войти</button>
      </form>
      <p class="register-link">
        Не являетесь участником?
        <a href="#" @click.prevent="showRegisterForm = true">Зарегистрироваться</a>
      </p>
    </div>

    <!-- Форма регистрации -->
    <div v-else-if="!isAuthenticated" class="auth-form">
      <h1>Регистрация</h1>
      <form @submit.prevent="handleRegister">
        <div class="form-group">
          <label for="name">Имя</label>
          <input
              id="name"
              v-model="registerForm.name"
              type="text"
              required
          />
        </div>
        <div class="form-group">
          <label for="login">Логин</label>
          <input
              id="login"
              v-model="registerForm.login"
              type="text"
              required
          />
        </div>
        <div class="form-group">
          <label for="email">E-mail</label>
          <input
              id="email"
              v-model="registerForm.email"
              type="email"
              required
          />
        </div>
        <div class="form-group">
          <label for="password">Пароль</label>
          <input
              id="password"
              v-model="registerForm.password"
              type="password"
              required
          />
        </div>
        <button type="submit" class="btn-primary">Зарегистрироваться</button>
      </form>
      <p class="login-link">
        Уже зарегистрированы?
        <a href="#" @click.prevent="showRegisterForm = false">Войти</a>
      </p>
    </div>

    <!-- Профиль пользователя -->
    <div v-else class="auth-form">

      <!-- Режим просмотра -->
      <div v-if="!editMode" class="profile-info">
        <h1>Профиль</h1>
        <div class="avatar-preview">
          <img
              v-if="editForm.avatar"
              :src="editForm.avatar"
              alt="Аватар"
          >
          <div v-else class="avatar-placeholder">
            {{ editForm.name.charAt(0).toUpperCase() }}
          </div>
        </div>
        <div class="form-group">
          <label>Имя:</label>
          <p class="profile-value">{{ currentUser.name }}</p>
        </div>
        <div class="form-group">
          <label>Логин:</label>
          <p class="profile-value">{{ currentUser.login }}</p>
        </div>
        <div class="form-group">
          <label>E-mail:</label>
          <p class="profile-value">{{ currentUser.email }}</p>
        </div>

        <div class="profile-actions">
          <button @click="editMode = true" class="btn-primary">Редактировать профиль</button>
          <button @click="handleLogout" class="btn-logout"><a href="/">Выйти</a></button>
        </div>
      </div>

      <!-- Режим редактирования -->
      <div v-else>
        <h1>Редактирование профиля</h1>
        <form @submit.prevent="handleUpdateProfile">
          <!-- Блок с аватаром -->
          <div class="avatar-upload">
            <div class="avatar-preview">
              <img v-if="editForm.avatar" :src="editForm.avatar" alt="Предпросмотр аватара">
              <div v-else class="avatar-placeholder">
                {{ editForm.name.charAt(0).toUpperCase() }}
              </div>
            </div>
            <div class="avatar-buttons">
              <label class="btn-primary">Выбрать аватар<input type="file" accept="image/*" @change="handleAvatarUpload" hidden></label>
              <button v-if="editForm.avatar" type="button" @click="removeAvatar" class="btn-remove">Удалить аватар</button>
            </div>
          </div>

          <!-- Поле имени -->
          <div class="form-group">
            <label for="edit-name">Имя</label>
            <input id="edit-name" v-model="editForm.name" type="text" required>
          </div>

          <!-- Поле логина -->
          <div class="form-group">
            <label for="edit-login">Логин</label>
            <input id="edit-login" v-model="editForm.login" type="text" required>
            <small v-if="loginError" class="error-message">{{ loginError }}</small>
          </div>

          <!-- Поле email -->
          <div class="form-group">
            <label for="edit-email">E-mail</label>
            <input id="edit-email" v-model="editForm.email" type="email" required>
          </div>

          <!-- Поле пароля -->
          <div class="form-group">
            <label for="edit-password">Новый пароль (оставьте пустым, чтобы не менять)</label>
            <input id="edit-password" v-model="editForm.password" type="password">
          </div>

          <!-- Кнопки действий -->
          <div class="form-actions">
            <button type="submit" class="btn-primary">Сохранить</button>
            <button type="button" @click="cancelEdit" class="btn-cancel">Отмена</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue';
import { useRouter } from 'vue-router';
import { LocalStorageService } from '../utils/localStorageService';

const router = useRouter();

const isAuthenticated = computed(() => LocalStorageService.isAuthenticated());
const currentUser = computed(() => LocalStorageService.getCurrentUser());

const showRegisterForm = ref(false);
const editMode = ref(false);

const loginForm = ref({
  loginOrEmail: '',
  password: ''
});

const registerForm = ref({
  name: '',
  login: '',
  email: '',
  password: ''
});

const editForm = ref({
  name: '',
  email: '',
  password: ''
});

// Заполняем форму редактирования при изменении currentUser
watch(currentUser, (user) => {
  if (user) {
    editForm.value = {
      name: user.name,
      login: user.login,
      email: user.email,
      password: ''
    };
  }
}, { immediate: true });

const handleLogin = () => {
  if (LocalStorageService.login(loginForm.value)) {
    router.push('/');
  } else {
    alert('Неверные данные для входа');
  }
};

const handleRegister = () => {
  if (LocalStorageService.register(registerForm.value)) {
    router.push('/');
  } else {
    alert('Пользователь с таким логином или email уже существует');
  }
};

const handleLogout = () => {
  LocalStorageService.logout();
  editMode.value = false;
  showRegisterForm.value = false;
};

const handleUpdateProfile = () => {
  if (LocalStorageService.updateProfile(editForm.value)) {
    editMode.value = false;
    alert('Профиль успешно обновлен');
  } else {
    alert('Ошибка при обновлении профиля');
  }
};

const handleAvatarUpload = (event) => {
  const file = event.target.files[0];
  if (!file) return;

  // Проверяем размер файла (максимум 2MB)
  if (file.size > 2 * 1024 * 1024) {
    alert('Максимальный размер файла - 2MB');
    return;
  }

  const reader = new FileReader();
  reader.onload = (e) => {
    editForm.value.avatar = e.target.result;
  };
  reader.readAsDataURL(file);
};

const removeAvatar = () => {
  editForm.value.avatar = null;
};

watch(currentUser, (user) => {
  if (user) {
    editForm.value = {
      name: user.name,
      login: user.login,
      email: user.email,
      avatar: user.avatar || null,
      password: ''
    };
  }
}, { immediate: true });

const cancelEdit = () => {
  editMode.value = false;
  // Восстанавливаем оригинальные значения
  const user = LocalStorageService.getCurrentUser();
  editForm.value = {
    name: user.name,
    login: user.login,
    email: user.email,
    avatar: user.avatar || null,
    password: ''
  };
};
</script>

<style scoped>
.auth-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 990px;
  padding-bottom: 90px;
}

.auth-form {
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: #170E1F;
  width: 100%;
  max-width: 520px;
  border-radius: 30px;
  padding: 40px;
  box-sizing: border-box;
  color: white;
}

h1, h2 {
  color: white;
  margin-bottom: 30px;
  text-align: center;
}

form {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
  width: 100%;
}

.form-group label {
  margin-bottom: 8px;
  font-size: 14px;
  color: #b8b8b8;
}

.form-group input {
  width: 100%;
  height: 50px;
  border: none;
  border-radius: 25px;
  font-size: 16px;
  padding: 0 20px;
  box-sizing: border-box;
  background-color: #221a32;
  color: white;
}

.profile-info {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.profile-value {
  width: 100%;
  height: 50px;
  border-radius: 25px;
  font-size: 16px;
  padding: 0 20px;
  box-sizing: border-box;
  background-color: #221a32;
  color: white;
  display: flex;
  align-items: center;
  margin: 0;
}

.btn-primary {
  width: 100%;
  height: 50px;
  font-size: 16px;
  background-color: #B13CFF;
  color: white;
  border: none;
  border-radius: 25px;
  cursor: pointer;
  margin-top: 10px;
  transition: background-color 0.3s;
}

.btn-logout {
  width: 100%;
  height: 50px;
  font-size: 16px;
  background-color: #ff4444;
  color: white;
  border: none;
  border-radius: 25px;
  cursor: pointer;
  margin-top: 10px;
}

.btn-logout a {
  color: white;
  text-decoration: none;
}

.btn-cancel {
  width: 100%;
  height: 50px;
  font-size: 16px;
  background-color: #ff4444;
  color: white;
  border: none;
  border-radius: 25px;
  cursor: pointer;
  margin-top: 10px;
  transition: background-color 0.3s;
}

.btn-remove {
  width: 100%;
  height: 50px;
  font-size: 16px;
  background-color: #ff4444;
  color: white;
  border: none;
  border-radius: 25px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.register-link, .login-link {
  color: white;
  margin-top: 20px;
  text-align: center;
}

.register-link a, .login-link a {
  color: #B13CFF;
  text-decoration: none;
  transition: color 0.3s;
}

.profile-actions {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 20px;
}

.avatar-upload {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 20px;
}

.avatar-preview {
  width: 200px;
  height: 200px;
  border-radius: 50%;
  overflow: hidden;
  margin-bottom: 15px;
  background-color: #221a32;
  display: flex;
  align-items: center;
  justify-content: center;
}

.avatar-preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.avatar-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 48px;
  font-weight: bold;
  color: #B13CFF;
  background-color: #221a32;
}

.avatar-buttons {
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
  max-width: 200px;
}

.avatar-buttons label{
  display: flex;
  justify-content: center;
  align-items: center;
}

.form-actions {
  display: flex;
  gap: 10px;
  width: 100%;
}

.error-message {
  color: #ff4444;
  font-size: 12px;
  margin-top: 5px;
}

input[type="file"] {
  display: none;
}
</style>