//dùng map sẽ gọn hơn
function nhanX(numbers: number[], multiplier: number): number[] {
  return numbers.map(n => n * multiplier);
}
const arr20 = [1, 2, 3, 4];
console.log(nhanX(arr20, 2));

const arr10 =[1,2,3,4];// Welcome to the TypeScript Playground, this is a website
function nhan (numbers: number[], multiplier: number): number[]
{
  // copy mang
  const arr = [...numbers];
  for (let i = 0; i <= numbers.length - 1; i++)
  {
    arr[i] = arr[i] * multiplier;
  }
  return arr;
}
console.log(nhan(arr10, 2));

// Phân biệt interface và type:
interface User {
  name: string
}

//interface có khả năng mở rộng: declaration merging
interface User {
  age: number
}

interface User {
  sex: Boolean
}

interface User {
  hometown: string
}

interface User {
  status: string
}

// Kết quả:
const i: User = {
  name: "Viet",
  age: 30,
  sex: true,
  hometown: 'Thai Binh',
  status: 'married'
}

console.log(i);

// Khác nhau dấu =
type User1 = {
  name: string
}

// // type Không merging được: thông dịch báo lỗi ngay là trùng User1
// type User1 ={
//   age: number
// }

const t: User1 = {
  name: "Nam"
}

console.log('Type chưa mở rộng: ' + t.name);

// muốn mở rộng type thì có thể dùng intersection type: &
type User2 = User1 & {
  age: number
}

const t2: User2 = {
  name: "Nam",
  age: 25
}

console.log('Type mở rộng: ' + t2.name + ' ' + t2.age);


// Viết lại vòng for cho nhớ
function vongFor (numbers: number[]): number[]
{
  // copy mang
  const arr = [...numbers];
  for (let i = 0; numbers.length-1; i++)
  {
    let swap = false;
    for (let j = 0; j < numbers.length-i-1; j++) // Mỗi lần lặp j sẽ đưa được 1 phần tử về đúng vị trí đúng đằng sau
    {
      //doi cho
      if (arr[j] > arr[j+1])
      {
        [arr[j], arr[j+1]] = [arr[j+1], arr[j]];
        swap = true;
      }
    }
    if (!swap) break; // nếu không có sự thay đổi nào thì đã sắp xếp xong rồi, không cần tiếp tục lặp nữa
  }
  return arr;
}
// goi ham
const arr =[5,2,3,4];

console.log('Sap xep tang dan: ' + vongFor(arr));

// Thuật toán trên có độ phức tạp O(n^2) vì có 2 vòng lặp lồng nhau. Tuy nhiên, nếu mảng đã được sắp xếp gần như hoàn chỉnh, thuật toán này sẽ hoạt động nhanh hơn với độ phức tạp O(n).
// Có thuật toán nào có độ phức tạp tốt hơn O(n^2) không? Có, như quicksort, mergesort, heapsort với độ phức tạp trung bình là O(n log n).
//quick sort: chọn 1 phần tử làm pivot, sau đó phân chia mảng thành 2 phần: phần nhỏ hơn pivot và phần lớn hơn pivot, sau đó đệ quy sắp xếp 2 phần này. Độ phức tạp trung bình O(n log n), nhưng trong trường hợp xấu nhất (khi mảng đã được sắp xếp hoặc gần như sắp xếp) có thể lên đến O(n^2).

// Sử dụng loop với while
function usingLoop()
{
  let i =0;
  while (i <= 10)
  {
    console.log('su dung while loop, gia tri thu: ' + i);
    i++;
    if (i <= 3) continue;
    else if (i >= 8) break;
  }
}
// Gọi hàm:
usingLoop();
// Thao tác với array
// splice làm thay đổi mảng gốc
//slice không thay đổi mảng gốc
function funMangSring (texts: string[]): void
{
  texts.forEach (text => {
    console.log(text);
  });
  // Add an element into Mang
  texts.push('Added 1');
  console.log('Sau khi thêm', texts );
  // copy array:
  const newtexts = texts.slice(0,2); // para 1: vị trí bắt đầu, para 2: số lượng phần tử
  console.log('Danh sách sau copy: ',newtexts);
  // Đổi vị trí 2 phần tử:
  [texts[0],texts[1]] = [texts[1],texts[0]];
  console.log('So khi đổi chỗ',texts);
}
// gọi hàm
const myArr = ['Hello', 'Goodbye'];
funMangSring(myArr);

// I. CÁC THUẬT TOÁN
//Bai toan sap xep
// bubble dung swap
// truong hop mang da duoc sap xep thi se nhanh hon chut (n) 
// function bubbleSort(numbers: number[]): number[] {
//   const arr = [...numbers]; // copy mảng

//   for (let i = 0; i < arr.length - 1; i++) {
//     let swap = false;
//     for (let j = 0; j < arr.length - 1 - i; j++) {
//       if (arr[j] > arr[j + 1]) {
//         [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
//         swap = true;
//       }
//     }
//     if (!swap) break;
//   }

//   return arr;
// }

// // Ví dụ
// console.log(bubbleSort([5, 3, 8, 1]));
// [1, 3, 5, 8]


// sap xep bubble chua toi uu (chua dung swap) >> do phuc tap van la NxN
// function bubbleSort(numbers: number[]): number[] {
//   const arr = [...numbers]; // copy mảng

//   for (let i = 0; i < arr.length - 1; i++) {
//     for (let j = 0; j < arr.length - 1 - i; j++) {
//       if (arr[j] > arr[j + 1]) {
//         [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
//       }
//     }
//   }

//   return arr;
// }

// // Ví dụ
// console.log(bubbleSort([5, 3, 8, 1]));
// // [1, 3, 5, 8]


//  // Cach 2: khong lam thay doi mang goc:
//   function sapXepTang2(numbers: number[]): number[] {
//     const arr = [...numbers];
//     for (let i = 0; i < arr.length - 1; i++) {
//       for (let j = i + 1; j < arr.length; j++) {
//         if (arr[j] < arr[i]) {
//           [arr[i], arr[j]] = [arr[j], arr[i]];
//         }
//       }
//   }

//   return arr;
// }
// const arr = [3, 7, 2, 9, 5]; 
// const result = sapXepTang2(arr);
// console.log(sapXepTang2(arr));

// Cach 1: selection sort:
// function sapXepTang (numbers: number[])
// {
//   let tg = numbers[0];
//   for (let i = 0 ; i < numbers.length - 1; i++)
//   {
//     for (let j = i + 1; j < numbers.length; j++)
//     {
//       if (numbers[j] < numbers[i])
//       {
//         tg = numbers[i];
//         numbers[i] = numbers[j];
//         numbers[j] = tg;
//       }
//     }
//   }
//   return numbers;
// }

// const arr = [3, 7, 2, 9, 5]; 
// const result = sapXepTang(arr);
// console.log(sapXepTang(arr));

// dùng tuble thì ngắn gọn hơn, nhưng object thì trong sáng hơn

// dùng object:
// function findMaxMin (numbers: number[])
// {
//   let max = numbers[0];
//   let min = numbers[0];
//   for (let i = 1; i < numbers.length; i++)
//   {
//     if (max < numbers[i])
//       max = numbers[i];
//     if (min > numbers[i])
//       min = numbers[i];
//   }
//   return [max, min]
// }
//Ví dụ
//const arr= [3, 7, 2, 9, 5];
// const result = findMaxMin(arr);
// console.log("max: " + result[0]);
// console.log("min: " + result[1]);


// function findMin(numbers: number[]): number {
//   let min = numbers[0];
//   for( let i = 1; i < numbers.length; i++)
//   {
//     if ( numbers[i] < min)
//     {
//       min = numbers[i];
//     }
//   }
//   return min;
// }
//Ví dụ
// console.log(findMin(arr)); // 2


// function findMax(numbers: number[]): number {
//   let max = numbers[0];

//   for (let i = 1; i < numbers.length; i++) {
//     if (numbers[i] > max) {
//       max = numbers[i];
//     }
//   }

//   return max;
// }

// //Ví dụ
// const arr = [3, 7, 2, 9, 5];
// console.log(findMax(arr)); // 9
// Cài đặt ts-node
// npm install -g typescript ts-node
// chạy CT:
// ts-node findMax.ts

// ========== QUICK SORT ALGORITHM ==========
// QuickSort là thuật toán sắp xếp chia để trị (divide-and-conquer)
// Độ phức tạp: O(n log n) trung bình, O(n²) trường hợp xấu
// Không sử dụng thêm bộ nhớ phụ: in-place sorting

// Phiên bản 1: QuickSort cơ bản
function quickSort1(arr: number[]): number[] {
  // Trường hợp cơ sở: mảng có 0 hoặc 1 phần tử
  if (arr.length <= 1) {
    return arr;
  }

  // Chọn phần tử pivot (phần tử giữa)
  const pivot = arr[Math.floor(arr.length / 2)];

  // Chia mảng thành 3 phần: nhỏ hơn, bằng, lớn hơn pivot
  const left = arr.filter(x => x < pivot);
  const middle = arr.filter(x => x === pivot);
  const right = arr.filter(x => x > pivot);

  // Gộp lại: left + middle + right (đã sắp xếp)
  return [...quickSort1(left), ...middle, ...quickSort1(right)];
}

// Phiên bản 2: QuickSort in-place (sắp xếp tại chỗ)
function quickSort2(arr: number[], low: number = 0, high: number = arr.length - 1): number[] {
  if (low < high) {
    // Tìm vị trí pivot sau khi phân vùng
    const pi = partition(arr, low, high);

    // Sắp xếp phần bên trái pivot
    quickSort2(arr, low, pi - 1);

    // Sắp xếp phần bên phải pivot
    quickSort2(arr, pi + 1, high);
  }
  return arr;
}

// Hàm phân vùng (partition): đưa pivot về đúng vị trí
function partition(arr: number[], low: number, high: number): number {
  // Chọn phần tử cuối cùng làm pivot
  const pivot = arr[high];

  // i là vị trí phần tử nhỏ hơn pivot
  let i = low - 1;

  // Duyệt từ low đến high-1
  for (let j = low; j < high; j++) {
    // Nếu phần tử nhỏ hơn pivot, đưa về bên trái
    if (arr[j] < pivot) {
      i++;
      // Hoán đổi arr[i] và arr[j]
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }

  // Đưa pivot vào đúng vị trí
  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
  return i + 1;
}

// Phiên bản 3: QuickSort với Generic (sắp xếp bất kỳ kiểu dữ liệu)
function quickSortGeneric<T>(
  arr: T[],
  low: number = 0,
  high: number = arr.length - 1,
  compare: (a: T, b: T) => number = (a, b) => {
    if (a < b) return -1;
    if (a > b) return 1;
    return 0;
  }
): T[] {
  if (low < high) {
    const pi = partitionGeneric(arr, low, high, compare);
    quickSortGeneric(arr, low, pi - 1, compare);
    quickSortGeneric(arr, pi + 1, high, compare);
  }
  return arr;
}

function partitionGeneric<T>(
  arr: T[],
  low: number,
  high: number,
  compare: (a: T, b: T) => number
): number {
  const pivot = arr[high];
  let i = low - 1;

  for (let j = low; j < high; j++) {
    if (compare(arr[j], pivot) < 0) {
      i++;
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }

  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
  return i + 1;
}

// ========== EXAMPLES ==========
console.log("===== QUICK SORT EXAMPLES =====");

// Ví dụ 1: QuickSort cơ bản
const arr11 = [64, 34, 25, 12, 22, 11, 90];
console.log("Ví dụ 1 - QuickSort cơ bản:");
console.log("Mảng gốc:", arr11);
console.log("Kết quả:", quickSort1(arr11));

// Ví dụ 2: QuickSort in-place
const arr22 = [64, 34, 25, 12, 22, 11, 90];
console.log("\nVí dụ 2 - QuickSort in-place:");
console.log("Mảng gốc:", arr22);
console.log("Kết quả:", quickSort2([...arr22])); // Sử dụng copy để giữ nguyên mảng gốc

// Ví dụ 3: QuickSort với Generic (sắp xếp objects)
interface Student {
  name: string;
  score: number;
}

const students: Student[] = [
  { name: "An", score: 85 },
  { name: "Bình", score: 95 },
  { name: "Chi", score: 78 },
  { name: "Đức", score: 88 }
];

console.log("\nVí dụ 3 - QuickSort Generic (sắp xếp theo điểm):");
console.log("Mảng gốc:", students);
const sortedStudents = quickSortGeneric(
  [...students],
  0,
  students.length - 1,
  (a, b) => a.score - b.score
);
console.log("Kết quả:", sortedStudents);