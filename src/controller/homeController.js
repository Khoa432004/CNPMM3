import db from '../models/index.js'; //import database
import CRUDService from '../services/CRUDService.js' //import service
//hàm getHomePage
let getHomePage = async (req, res) => {
  //return res.send('Nguyễn Hữu Trung');
  try {
    let data = await db.User.find({}).lean(); //lấy dữ liệu từ MongoDB
    // Convert _id thành id để tương thích với views
    data = data.map(user => ({
      ...user,
      id: user._id.toString()
    }));
    console.log('...................');
    console.log(data);
    console.log('...................');
    return res.render('homepage.ejs',{
      data: data //trả dữ liệu data về view
    });
  } catch (e) {
    console.log('Error in getHomePage:', e);
    return res.render('homepage.ejs', {
      data: [] // Trả về mảng rỗng nếu có lỗi
    });
  }
}
//hàm getAbout
let getAboutPage = (req, res) => {
  return res.render('test/about.ejs');
}

//hàm CRUD
let getCRUD = (req, res) => {
  return res.render('crud.ejs');
}

//hàm findAll CRUD
let getFindAllCrud = async (req, res) => {
  let data = await CRUDService.getAllUser();
  // console.log('---');
  // console.log(data);
  // console.log('---');
  //return res.send('FindAll crud to server');
  return res.render('users/findAllUser.ejs',{
    datalist: data
  }); //gọi view và truyền dữ liệu ra view
}

//hàm post CRUD
let postCRUD = async (req, res) => { //dùng async để xử lý bất đồng bộ
  let message = await CRUDService.createNewUser(req.body); //gọi service
  //console.log(req.body); //lấy thông tin body của http request
  console.log(message);
  return res.send('Post crud to server');
}

//hàm lấy dữ liệu để edit
let getEditCRUD = async (req, res) => {
  let userId = req.query.id;
  if(userId) { //check Id
    let userData = await CRUDService.getUserInfoById(userId);
    // console.log('---');
    // console.log(userData);
    // console.log('---');
    return res.render('users/editUser.ejs',{
      data: userData
    });
  }else{
    return res.send('không lấy được id');
  }
  // console.log(req.query.id);
}

let putCRUD = async (req, res) =>{
  let data = req.body;
  let data1 = await CRUDService.updateUser(data);//update rồi hiển thị lại danh sách user
  //let data1 = await CRUDService.getAllUser();//hiển thị danh sách user
  return res.render('users/findAllUser.ejs',{
    datalist: data1
  });
  // return res.send('update thành công');
}

//hàm xóa user
let deleteCRUD = async (req, res) => {
  let id = req.query.id; //vì trên view ?id=1
  if(id){
    await CRUDService.deleteUserById(id);
    return res.send('Deleted!!!!!!!!!!!!');
  }else{
    return res.send('Not find user')
  }
}

//export ra object
module.exports = {
  getHomePage: getHomePage,
  getAboutPage: getAboutPage,
  getCRUD: getCRUD,
  postCRUD: postCRUD,
  getFindAllCrud: getFindAllCrud,
  getEditCRUD: getEditCRUD,
  putCRUD: putCRUD,
  deleteCRUD: deleteCRUD
}
