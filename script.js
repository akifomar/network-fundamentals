const layerDetails = {
  application: {
    title: "Application",
    copy: "The layer closest to the user. It gives software the rules it needs to request, format, and understand data.",
    examples: "HTTP requests · domain names"
  },
  transport: {
    title: "Transport",
    copy: "The conversation manager. It decides how data is split, delivered, checked, and reassembled between two endpoints.",
    examples: "TCP sessions · UDP datagrams"
  },
  internet: {
    title: "Internet",
    copy: "The routing layer. It gives packets addresses and helps them find a path across connected networks.",
    examples: "IP addresses · ICMP checks"
  },
  access: {
    title: "Network access",
    copy: "The local handoff. It moves frames across the physical or wireless link your device is connected to.",
    examples: "Wi-Fi frames · Ethernet cables"
  }
};

const title = document.querySelector("#detail-title");
const copy = document.querySelector("#detail-copy");
const examples = document.querySelector("#detail-examples");

document.querySelectorAll(".layer-card").forEach((button) => {
  button.addEventListener("click", () => {
    const detail = layerDetails[button.dataset.layer];
    document.querySelectorAll(".layer-card").forEach((card) => {
      const active = card === button;
      card.classList.toggle("is-active", active);
      card.setAttribute("aria-selected", String(active));
    });
    title.textContent = detail.title;
    copy.textContent = detail.copy;
    examples.textContent = detail.examples;
  });
});
