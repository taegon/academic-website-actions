<template>
  <div class="publications">
    <h2>Publications</h2>
    <ul>
      <li
        class="publication"
        v-for="publication in sortedPublications"
        :key="publication.title"
      >
        <strong>
          {{ publication.title }}
        </strong>
        <br />
        <vue-markdown
          class="is-size-7 authors"
          :source="emphasizeMe(publication.authors)"
        ></vue-markdown>
        <span
          class="is-size-7"
        >
          <em>{{ publication.booktitle }}</em>
          <span class="venue-badge">{{ publication.shortBooktitle }}</span>
          <span class="year-badge">{{ publication.year }}</span>
          <span v-if="publication.citations" class="citation-badge">
            Cited: {{ publication.citations }}
          </span>
        </span>
        <br v-if="publication.links" />
        <vue-markdown
          v-if="publication.links"
          class="is-size-7"
          :source="publication.links"
        ></vue-markdown>
      </li>
    </ul>
  </div>
</template>

<script>
import VueMarkdown from 'vue-markdown';
export default {
  name: 'publications',
  props: [
    'contents',
    'publications',
  ],
  components: {
    VueMarkdown,
  },
  data() {
    return {};
  },
  computed: {
    sortedPublications() {
      return this.publications.slice().sort((a, b) => {
        // Sort by year descending
        return parseInt(b.year) - parseInt(a.year);
      });
    }
  },
  methods: {
    emphasizeMe(text) {
      // Emphasize "G Park" in various formats
      let result = text;
      result = result.replace(/G Park/g, '**G Park**');
      result = result.replace(/G\. Park/g, '**G. Park**');
      result = result.replace(/Gyeongseo Park/g, '**Gyeongseo Park**');
      return result;
    }
  },
}
</script>

<style lang="scss" scoped>
  .publications {
    h2 {
      margin-bottom: 1rem;
      border-bottom: 2px solid #3273dc;
      padding-bottom: 0.5rem;
    }

    ul {
      list-style: none;
      padding-left: 0;
    }

    .publication {
      margin-bottom: 1.5rem;
      padding: 1rem;
      background: #f9f9f9;
      border-radius: 8px;
      border-left: 4px solid #3273dc;

      strong {
        color: #2c3e50;
        font-size: 1rem;
        line-height: 1.4;
      }

      .authors {
        margin: 0.3rem 0;
        color: #555;
      }
    }

    .venue-badge {
      display: inline-block;
      background: #3273dc;
      color: white;
      padding: 0.1rem 0.5rem;
      border-radius: 4px;
      font-size: 0.75rem;
      margin-left: 0.5rem;
      font-weight: bold;
    }

    .year-badge {
      display: inline-block;
      background: #48c774;
      color: white;
      padding: 0.1rem 0.5rem;
      border-radius: 4px;
      font-size: 0.75rem;
      margin-left: 0.3rem;
    }

    .citation-badge {
      display: inline-block;
      background: #ffdd57;
      color: #333;
      padding: 0.1rem 0.5rem;
      border-radius: 4px;
      font-size: 0.75rem;
      margin-left: 0.3rem;
    }
  }
</style>
