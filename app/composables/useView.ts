// Composable for mobile view switching between projects and chat
export const useView = () => {
  // View states: 'projects' | 'chat'
  const currentView = ref<"projects" | "chat">("projects");

  // Switch to projects view
  const showProjects = () => {
    currentView.value = "projects";
  };

  // Switch to chat view
  const showChat = () => {
    currentView.value = "chat";
  };

  // Toggle between views (useful for swipe)
  const toggleView = () => {
    currentView.value = currentView.value === "projects" ? "chat" : "projects";
  };

  return {
    currentView: readonly(currentView),
    showProjects,
    showChat,
    toggleView,
  };
};
