import fastify from "fastify";
import view from "@fastify/view";
import pug from "pug";
import getUsers from "./utils.js";

export default async () => {
  const app = fastify();

  const users = getUsers();

  // BEGIN (write your solution here)
 await app.register(view, {
    engine: { pug },
    root: `${__dirname}/views`,
    viewExt: 'pug',
  });

  app.get('/users', async (request, reply) => {
    return reply.view('users/index.pug', { users });
  });

  app.get('/users/:id', async (request, reply) => {
    const { id } = request.params;
    const user = users.find((u) => String(u.id) === String(id));

    if (!user) {
      return reply.code(404).type('text/plain').send('User not found');
    }

    return reply.view('users/show.pug', { user });
  });
  // END

  return app;
};
