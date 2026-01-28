import { fail } from '@sveltejs/kit'
import * as db from "$lib/server/database.js";
export function load({ cookies }){
    console.log("Whats up");
    let id = cookies.get('userid');
    if(!id){
        id = crypto.randomUUID();
        cookies.set('userid', id, { path: '/' });
    }
    return {
        flights: db.getFlights(id)
    }

}
export const actions = {
  create: async({cookies, request}) => {
      const data = await request.formData();
      try {
          db.createFlight(cookies.get('userid'), data.get('from'), data.get('to'));
      } catch(error){
          return fail(400, {
              to: data.get('to'),
              from: data.get('from'),
              error: error.message
          })
      }
      return { success: true };
  }
};