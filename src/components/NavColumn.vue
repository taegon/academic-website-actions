<template>
  <div class="nav-column">
    <div class="name-title has-text-centered">
      {{ contents.name }}
    </div>
    <div class="affiliation has-text-centered">
      Researcher @ ETRI
    </div>
    <img
      class="profile"
      :src="contents.image"
      alt="Profile Photo"
    />
    <vue-markdown
      class="content has-text-centered contact-info"
      :source="contents.shortcontact"
    ></vue-markdown>
    <div class="research-areas has-text-centered">
      <span class="tag">Computer Architecture</span>
      <span class="tag">Computer Systems</span>
    </div>
  </div>
</template>

<script>
import VueMarkdown from 'vue-markdown';
export default {
  name: 'nav-column',
  props: [
    'contents',
  ],
  components: {
    VueMarkdown,
  },
};
</script>

<style lang="scss" scoped>
  .nav-column {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    padding: 2rem 1rem;
    border-radius: 12px;
    color: white;
  }

  .name-title {
    font-size: 1.5rem;
    font-weight: bold;
    margin-bottom: 0.25rem;
  }

  .affiliation {
    font-size: 0.9rem;
    opacity: 0.9;
    margin-bottom: 1rem;
  }

  .profile {
    display: block;
    border-radius: 50%;
    margin: 1.5rem auto;
    width: 50%;
    max-width: 180px;
    height: auto;
    border: 4px solid rgba(255, 255, 255, 0.8);
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  }

  .contact-info {
    font-size: 0.9rem;
  }

  .contact-info ::v-deep a {
    color: white;
    text-decoration: underline;
  }

  .contact-info ::v-deep a:hover {
    opacity: 0.8;
  }

  .contact-info ::v-deep strong {
    color: white;
  }

  .research-areas {
    margin-top: 1rem;

    .tag {
      display: inline-block;
      background: rgba(255, 255, 255, 0.2);
      color: white;
      padding: 0.25rem 0.75rem;
      border-radius: 20px;
      font-size: 0.75rem;
      margin: 0.25rem;
    }
  }
</style>
