const { object, string, array, number } = require("yup");

const payload = {
  body: object({
    title: string().required(),
    categoryID: number().required(),
    tags: array().required()
  }),
};

exports.assignProfileSchema = object({ ...payload });