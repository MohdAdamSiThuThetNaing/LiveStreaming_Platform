const { object, string, array } = require("yup");

const payload = {
  body: object({
    username: string(),
    email: string().email().required(),
    password: string().required()
    //  .min(6, "Minium word should be 6")
    //  .matches(
    //    /^(?=.*[0-9])(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]{6,16}$/,
    //    "Password must be strong"
    //  ),
  }),
};

exports.assignUserSchema = object({ ...payload });

const payload2 = {
  body: object({
    password: string().required()
     // .min(6, "Minium word should be 6")
     // .matches(
     //   /^(?=.*[0-9])(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]{6,16}$/,
     //   "Password must be strong"
     // ),
  }),
};

exports.assignUserPasswordSchema = object({ ...payload2 });