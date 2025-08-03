 const  express =  require("express");

 const contactControllers = require("../controllers/contactControllers");

 const router = express.Router();

 router.get("/", contactControllers.getAllContacts);
 
 router.post("/", contactControllers.createContact);
 router.get("/:id", contactControllers.getContact);

 router.put("/:id", contactControllers.updateContact);

 router.delete("/:id", contactControllers.deleteContact);
 module.exports = router;