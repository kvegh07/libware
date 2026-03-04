import db from '../../app/models/modrels.js';

async function up({context: QueryInterface}) {
  if(db.Book) {
    await db.Book.bulkCreate([
      { isbn: "aaa", title: "Kincses", author: "Béla", totalCopies: 3 },
      { isbn: "aa2", title: "Hegy", author: "Béla", totalCopies: 3 },
      { isbn: "aa3", title: "Folyó", author: "Béla", totalCopies: 3 },
    ]);
  }else {
    await QueryInterface.bulkInsert('books', [

    ]);
  }

}

async function down({context: QueryInterface}) {
  await QueryInterface.bulkDelete('books');
}

export { up, down }
