// OOP - Object-Oriented Programming (Lập trình hướng đối tượng) polymorphism (đa hình) - tính đa hình
abstract class BasePage {
  // Class trừu tượng với phương thức trừu tượng: tức chỉ khai lớp con kế thừa mới có thể implement phương thức navigate, còn BasePage không thể khởi tạo đối tượng
  // abstract class: là hidden implementation, chỉ cung cấp interface cho lớp con kế thừa, còn BasePage không thể khởi tạo đối tượng
  abstract navigate(): void;
}

class LoginPage extends BasePage {
  navigate() {
    console.log("Login page");
  }
}

class DashboardPage extends BasePage {
  navigate() {
    console.log("Dashboard page");
  }
}
class CMS extends BasePage {
  navigate() {
    console.log("CMS page");
  }
}
// run
const page1: BasePage = new LoginPage();
page1.navigate();

const page2: BasePage = new DashboardPage();
page2.navigate();

const page3: BasePage = new CMS();
page3.navigate();