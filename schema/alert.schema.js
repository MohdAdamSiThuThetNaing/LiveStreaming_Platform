const { object, string, array, number } = require("yup");

const payload = {
  body: object({
    userID: number().required(),
    variantID: number().required(),
    streamKey: string().required()
    //  .min(6, "Minium word should be 6")
    //  .matches(
    //    /^(?=.*[0-9])(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]{6,16}$/,
    //    "Password must be strong"
    //  ),
  }),
};

exports.assignAlertSchema = object({ ...payload });