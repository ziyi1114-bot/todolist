const task_name_el = document.querySelector("input.task_name");
const task_add_block_el = document.querySelector("div.task_add_block");

task_name_el.addEventListener("focus", function () {
  task_add_block_el.classList.add("-on");
});

task_name_el.addEventListener("blur", function () {
  task_add_block_el.classList.remove("-on");
});

//新增代辦清單
const task_add_btn = document.querySelector("button.task_add");
const task_list_el = document.querySelector("ul.task_list");
// window.addEventListener("keyup", function (e) {
//   if (e.code == "Enter") {
//     console.log("111");
//   }
// });

task_add_btn.addEventListener("click", function () {
  let task_text = task_name_el.value.trim();
  if (task_text !== "") {
    task_name_el.value = "";
    task_list_el.insertAdjacentHTML(
      "afterbegin",
      `<li>
  <div class="item_flex">
    <div class="left_block">
      <div class="btn_flex">
        <button type="button" class="btn_up">往上</button>
        <button type="button" class="btn_down">往下</button>
      </div>
    </div>
    <div class="middle_block">
      <div class="star_block">
        <span class="star" data-star="1"><i class="fas fa-star"></i></span>
        <span class="star" data-star="2"><i class="fas fa-star"></i></span>
        <span class="star" data-star="3"><i class="fas fa-star"></i></span>
        <span class="star" data-star="4"><i class="fas fa-star"></i></span>
        <span class="star" data-star="5"><i class="fas fa-star"></i></span>
      </div>
      <p class="para">${task_text}</p>
    </div>
    <div class="right_block">
      <div class="btn_flex">
        <button type="button" class="btn_update">更新</button>
        <button type="button" class="btn_delete">移除</button>
      </div>
    </div>
  </div>
</li>`
    );
  } else {
  }
});
