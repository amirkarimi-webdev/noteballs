<template>
  <div class="notes">
    <div class="card has-background-success p-4">
      <div class="field">
        <div class="control">
          <textarea class="textarea" placeholder="Add a new note"></textarea>
        </div>
      </div>

      <div class="field is-grouped is-grouped-right">
        <div class="control">
          <button class="button is-link has-background-primary-dark" >Add New Note</button>
        </div>
      </div>
    </div>
    <div class="card" v-for="i in 3">
      <div class="card-content">
        <div class="content">
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Sed mollitia perferendis eos
          dolorem id officia deserunt quia impedit est quasi voluptatem adipisci laboriosam voluptas
          doloremque, suscipit modi, debitis voluptates! Necessitatibus?
        </div>
      </div>
      <footer class="card-footer">
        <a href="#" class="card-footer-item">Edit</a>
        <a href="#" class="card-footer-item">Delete</a>
      </footer>
    </div>
  </div>
</template>
