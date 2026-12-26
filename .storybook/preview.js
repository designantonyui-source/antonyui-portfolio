import "../assets/css/refresh-preview.css";

document.body.classList.add("page-refresh");

const preview = {
  globalTypes: {
    theme: {
      name: "Theme",
      description: "Light / dark",
      defaultValue: "light",
      toolbar: {
        icon: "circlehollow",
        items: [
          { value: "light", title: "Light" },
          { value: "dark", title: "Dark" },
        ],
      },
    },
  },
  decorators: [
    (Story, context) => {
      document.documentElement.setAttribute(
        "data-theme",
        context.globals.theme || "light",
      );
      return `<div style="padding:8px">${Story()}</div>`;
    },
  ],
  parameters: {
    layout: "padded",
    options: {
      storySort: {
        order: ["Tokens", "Components"],
      },
    },
  },
};

export default preview;
