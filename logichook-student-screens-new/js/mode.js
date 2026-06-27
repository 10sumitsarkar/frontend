            // *******Mode Button js**********
            const nightButton = document.querySelector("#mode-button");
            nightButton.addEventListener("click", () => {
                document.querySelector('body').classList.toggle('dark-mode');
                var bodyClassName = document.querySelector('body').className;
                // Set Item
                localStorage.setItem("bodyClassName", bodyClassName);
            });

            // Get
            var getedClass = localStorage.getItem("bodyClassName");
            if (getedClass == 'dark-mode') {
                document.querySelector('body').classList.add(getedClass);
            }