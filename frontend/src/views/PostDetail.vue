<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { api } from '../api'

const route = useRoute()
const currentUser = ref('')
const post = ref(null)
const editForm = ref({ title: '', content: '', source: '', tags: '' })

async function load() {
  currentUser.value = await api.me()
  post.value = await api.getPost(route.params.id)
  if (post.value) {
    editForm.value = {
      title: post.value.title,
      content: post.value.content,
      source: post.value.source,
      tags: post.value.tags.join(', '),
    }
  }
}

async function onEdit() {
  await api.editPost({ id: route.params.id, ...editForm.value })
  await load()
}

onMounted(load)
</script>

<template>
  <p v-if="post === null">존재하지 않는 글이에요.</p>
  <div v-else>
    <h1>{{ post.title }}</h1>
    <p>분야: {{ post.category }}</p>
    <p>작성자: {{ post.username }}</p>
    <p>{{ post.content }}</p>
    <p>출처: {{ post.source }}</p>
    <p>태그: {{ post.tags.join(', ') }}</p>

    <div v-if="post.username === currentUser">
      <h3>글 수정</h3>
      <form @submit.prevent="onEdit">
        <input v-model="editForm.title" type="text">
        <textarea v-model="editForm.content"></textarea>
        <input v-model="editForm.source" type="text">
        <input v-model="editForm.tags" type="text">
        <button type="submit">수정</button>
      </form>
    </div>
  </div>
</template>
