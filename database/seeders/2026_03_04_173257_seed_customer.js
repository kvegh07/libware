import db from '../../app/models/modrels.js';

async function up({context: QueryInterface}) {
  if(db.Customer) {
    await db.Customer.bulkCreate([
          { idNumber: "ab123", fullname: "Kati", email: "kati@valahol.lan" },
          { idNumber: "ab124", fullname: "Pali", email: "pali@valahol.lan" },
          { idNumber: "ab125", fullname: "Lali", email: "lali@valahol.lan" },
    ]);
  }else {
    await QueryInterface.bulkInsert('customers', [

    ]);
  }

}

async function down({context: QueryInterface}) {
  await QueryInterface.bulkDelete('customers');
}

export { up, down }
