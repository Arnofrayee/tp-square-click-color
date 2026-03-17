const $cases = document.querySelectorAll("button");
for (let i = 0; i < $cases.length; i++) {
	$cases[i].addEventListener("click", (e) => {
		$cases[i].classList.remove("rouge");
		$cases[i].classList.add("bleu");
	});
	$cases[i].addEventListener("contextmenu", (e) => {
		e.preventDefault();
		$cases[i].classList.remove("bleu");
		$cases[i].classList.add("rouge");
	});
}
