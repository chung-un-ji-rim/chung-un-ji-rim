<script setup>
import { ref, onMounted } from 'vue'
import { api } from '../api'
import { CATEGORIES } from '../categories'

const currentUser = ref('로그인 안 되어 있음')
const posts = ref([])

const signupForm = ref({ username: '', password: '' })
const loginForm = ref({ username: '', password: '' })
const postForm = ref({ title: '', content: '', category: '', source: '', tags: '' })

async function refreshStatus() {
  currentUser.value = await api.me()
}

async function loadPosts() {
  posts.value = await api.getPosts()
}

async function onSignup() {
  alert(await api.signup(signupForm.value.username, signupForm.value.password))
  signupForm.value = { username: '', password: '' }
}

async function onLogin() {
  alert(await api.login(loginForm.value.username, loginForm.value.password))
  loginForm.value = { username: '', password: '' }
  await refreshStatus()
}

async function onLogout() {
  alert(await api.logout())
  await refreshStatus()
}

async function onCheckStatus() {
  await refreshStatus()
  alert(currentUser.value)
}

async function onCreatePost() {
  const message = await api.createPost(postForm.value)
  alert(message)
  postForm.value = { title: '', content: '', category: '', source: '', tags: '' }
  await loadPosts()
}

async function onDeletePost(id) {
  await api.deletePost(id)
  await loadPosts()
}

onMounted(async () => {
  await refreshStatus()
  await loadPosts()
})
</script>

<template>
  <h1 style="color: blue;">청운지림</h1>
  <p>안녕하세요, 청운지림입니다!</p>
  <button @click="onCheckStatus">로그인 상태 확인</button>

  <h2>회원가입</h2>
  <form @submit.prevent="onSignup">
    <input v-model="signupForm.username" type="text" placeholder="아이디" required>
    <input v-model="signupForm.password" type="password" placeholder="비밀번호" required>
    <button type="submit">가입하기</button>
  </form>

  <h2>로그인</h2>
  <form @submit.prevent="onLogin">
    <input v-model="loginForm.username" type="text" placeholder="아이디" required>
    <input v-model="loginForm.password" type="password" placeholder="비밀번호" required>
    <button type="submit">로그인</button>
  </form>

  <h2>로그아웃</h2>
  <form @submit.prevent="onLogout">
    <button type="submit">로그아웃</button>
  </form>

  <h2>글쓰기</h2>
  <form @submit.prevent="onCreatePost">
    <input v-model="postForm.title" type="text" placeholder="글 제목" required>
    <textarea v-model="postForm.content" placeholder="글 내용" required></textarea>
    <select v-model="postForm.category" required>
      <option value="">대분야 선택</option>
      <option v-for="category in CATEGORIES" :key="category" :value="category">{{ category }}</option>
    </select>
    <input v-model="postForm.tags" type="text" placeholder="태그 (쉼표로 구분, 선택사항)">
    <input v-model="postForm.source" type="text" placeholder="출처 (선택사항)">
    <button type="submit">게시하기</button>
  </form>

  <div>
    <p v-for="post in posts" :key="post.id">
      [{{ post.category }}]
      <router-link :to="`/knowledge/${post.id}`">{{ post.title }}</router-link>
      <button v-if="post.username === currentUser" @click="onDeletePost(post.id)">삭제</button>
    </p>
  </div>
</template>
