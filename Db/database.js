//fs(file system)node's inbult module it reads,write,deletes file(no need for npm install)
import fs from 'fs'
//path(inbuilt)it builds paths safely
import path, { dirname } from 'path'
//built-in url module
import { fileURLToPath } from 'url'
/**
 * import.meta.url is the current file location(file:///c:/USER/project/db.js)
 * fileURLToPath()=>converts it to a normal path(c:\Users\USER\project\db.js)
 * _filename is the full path of the file
 */
const __filename = fileURLToPath(import.meta.url)
//strip the full path to get the directory
const __dirname = path.dirname(__filename)
//path.join combines the directory  with the .json to build a full path to the data file
const dbfilepath = path.join(__dirname, 'database.json')

/**
 * fs.readFileSync=>read the file and return its contents ,
 * utf-8=>decode the contents to text **omition fetches contents as raw bytes**
 * sync=>node to read everything before moving on
 * JSON.parse=>converts the text into  real javascript object or array(structured formart) i.e
 * let text='{"name":"Anna',"age":20}' after parse it is received as ***object***
 */
const database = JSON.parse(fs.readFileSync(dbfilepath, 'utf-8'))
//how to share thing contents with the other files
export default database //import database from './database.js'=>how to refrence this file
