const arr = [1, 2, 3, 4, 1, 0, 2, 2];

const divide = (arr, target) => {
  // Write your code here
	let n = arr.length
	let res = [], sub = [];
	let r = 0, sum = 0;

	while(r < n) {
		sum += arr[r];

		if(sum > target) {
			res.push([...sub]);
			sub = [arr[r]];
			sum = arr[r];
		} else {
			sub.push(arr[r]);
		}
		r++;
	}

	res.push(sub);

	return res;
};

const n = prompt("Enter n: ");
alert(JSON.stringify(divide(arr, n)));
