// Options communes : dates automatiques, et "id" à la place de "_id" dans le JSON
export const schemaOptions = {
  timestamps: true,
  toJSON: {
    versionKey: false,
    transform: (doc, json) => {
      const { _id, ...fields } = json;
      return { id: String(_id), ...fields };
    },
  },
};
