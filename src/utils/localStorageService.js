// src/utils/localStorageService.js

export const LocalStorageService = {
    // Инициализация базы данных
    initDB() {
        if (!localStorage.getItem('appDatabase')) {
            const initialDB = {
                users: [],
                games: [],
                designs: [],
                settings: {},
                // другие коллекции по необходимости
            };
            localStorage.setItem('appDatabase', JSON.stringify(initialDB));
        }
    },

    // Получение всей базы данных
    getDB() {
        const db = localStorage.getItem('appDatabase');
        return db ? JSON.parse(db) : null;
    },

    // Получение конкретной коллекции
    getCollection(collectionName) {
        const db = this.getDB();
        return db ? db[collectionName] : null;
    },

    // Обновление коллекции
    updateCollection(collectionName, data) {
        const db = this.getDB();
        if (db) {
            db[collectionName] = data;
            localStorage.setItem('appDatabase', JSON.stringify(db));
        }
    },

    // Очистка базы данных
    clearDB() {
        localStorage.removeItem('appDatabase');
    },

    // Проверка авторизации
    isAuthenticated() {
        return !!localStorage.getItem('currentUser');
    },

    // Получение текущего пользователя
    getCurrentUser() {
        const user = localStorage.getItem('currentUser');
        return user ? JSON.parse(user) : null;
    },

    // Авторизация
    login(userData) {
        const db = this.getDB();
        if (!db) return false;

        const user = db.users.find(u =>
            (u.login === userData.loginOrEmail || u.email === userData.loginOrEmail) &&
            u.password === userData.password
        );

        if (user) {
            localStorage.setItem('currentUser', JSON.stringify(user));
            return true;
        }
        return false;
    },

    // Регистрация
    register(userData) {
        const db = this.getDB();
        if (!db) return false;

        // Проверка на существующего пользователя
        const userExists = db.users.some(u =>
            u.login === userData.login || u.email === userData.email
        );

        if (userExists) return false;

        const newUser = {
            id: Date.now(),
            name: userData.name,
            login: userData.login,
            email: userData.email,
            password: userData.password,
            createdAt: new Date().toISOString()
        };

        db.users.push(newUser);
        this.updateCollection('users', db.users);
        localStorage.setItem('currentUser', JSON.stringify(newUser));
        return true;
    },

    // Выход
    logout() {
        localStorage.removeItem('currentUser');
    },

    // Обновление профиля
    updateProfile(userData) {
        const db = this.getDB();
        const currentUser = this.getCurrentUser();
        if (!db || !currentUser) return false;

        // Проверяем, не занят ли новый логин другим пользователем
        if (userData.login && userData.login !== currentUser.login) {
            const loginExists = db.users.some(u =>
                u.login === userData.login && u.id !== currentUser.id
            );
            if (loginExists) return false;
        }

        const userIndex = db.users.findIndex(u => u.id === currentUser.id);
        if (userIndex === -1) return false;

        const updatedUser = {
            ...db.users[userIndex],
            name: userData.name,
            email: userData.email,
            login: userData.login || db.users[userIndex].login,
            avatar: userData.avatar || db.users[userIndex].avatar
        };

        if (userData.password) {
            updatedUser.password = userData.password;
        }

        db.users[userIndex] = updatedUser;
        this.updateCollection('users', db.users);
        localStorage.setItem('currentUser', JSON.stringify(updatedUser));
        return true
    }
};