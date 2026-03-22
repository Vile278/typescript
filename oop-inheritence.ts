class BasePageA {
  navigate(url: string): void {
    console.log(`Navigating to ${url}`);
  }
  add(a: number, b: number): number {
    return a + b;
  }
}
class ChildLoginPage extends BasePageA {
  login(username: string, password: string): void {
    console.log("Logging in...");
  }
}
const loginPage2 = new ChildLoginPage();

loginPage2.navigate("https://example.com"); // kế thừa từ BasePage
loginPage2.login("admin", "123");
console.log(loginPage2.add(2,3)); // kế thừa từ BasePage
