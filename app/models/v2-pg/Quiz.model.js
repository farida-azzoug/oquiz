import { client } from '../../db.js';
import { CoreModel } from '../v2-pg/Core.model.js';

export class QuizModel extends CoreModel {
  #name;
  #description;
  #id_app_user;

  constructor(obj) {
    super(obj);
    this.#name = obj.name;
    this.#description = obj.description;
    this.#id_app_user = obj.id_app_user;
  }

  get name() {
    return this.#name;
  }

  get description() {
    return this.#description;
  }

  static async findAll() {
    const { rows } = await client.query('SELECT * FROM quiz');
    return rows.map(row => new QuizModel(row));
  }
}