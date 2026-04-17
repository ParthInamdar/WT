// Workout Planner App JavaScript

class WorkoutPlanner {
    constructor() {
        this.currentDay = 'monday';
        this.currentView = 'day';
        this.editingExerciseId = null;
        this.workoutData = this.initializeWorkoutData();
        this.init();
    }

    initializeWorkoutData() {
        return {
            monday: {
                title: 'Chest & Triceps',
                duration: 60,
                exercises: [
                    {
                        id: 1,
                        name: 'Bench Press',
                        description: 'Classic compound movement for chest, shoulders, and triceps',
                        sets: 4,
                        reps: '8-10',
                        rest: 90,
                        muscle: 'Chest',
                        difficulty: 'intermediate',
                        completed: false
                    },
                    {
                        id: 2,
                        name: 'Dumbbell Flyes',
                        description: 'Isolation exercise for chest development',
                        sets: 3,
                        reps: '12-15',
                        rest: 60,
                        muscle: 'Chest',
                        difficulty: 'intermediate',
                        completed: false
                    },
                    {
                        id: 3,
                        name: 'Push-ups',
                        description: 'Bodyweight exercise for chest and triceps',
                        sets: 3,
                        reps: '15-20',
                        rest: 45,
                        muscle: 'Chest',
                        difficulty: 'beginner',
                        completed: false
                    },
                    {
                        id: 4,
                        name: 'Tricep Dips',
                        description: 'Bodyweight exercise for triceps development',
                        sets: 3,
                        reps: '10-15',
                        rest: 60,
                        muscle: 'Arms',
                        difficulty: 'intermediate',
                        completed: false
                    }
                ]
            },
            tuesday: {
                title: 'Back & Biceps',
                duration: 70,
                exercises: [
                    {
                        id: 5,
                        name: 'Pull-ups',
                        description: 'Compound movement for back and biceps',
                        sets: 4,
                        reps: '6-10',
                        rest: 90,
                        muscle: 'Back',
                        difficulty: 'intermediate',
                        completed: false
                    },
                    {
                        id: 6,
                        name: 'Bent Over Rows',
                        description: 'Compound movement for back development',
                        sets: 4,
                        reps: '8-12',
                        rest: 90,
                        muscle: 'Back',
                        difficulty: 'intermediate',
                        completed: false
                    },
                    {
                        id: 7,
                        name: 'Lat Pulldowns',
                        description: 'Isolation exercise for lats',
                        sets: 3,
                        reps: '10-15',
                        rest: 60,
                        muscle: 'Back',
                        difficulty: 'beginner',
                        completed: false
                    },
                    {
                        id: 8,
                        name: 'Bicep Curls',
                        description: 'Isolation exercise for biceps',
                        sets: 3,
                        reps: '10-15',
                        rest: 60,
                        muscle: 'Arms',
                        difficulty: 'beginner',
                        completed: false
                    },
                    {
                        id: 9,
                        name: 'Hammer Curls',
                        description: 'Variation for bicep and forearm development',
                        sets: 3,
                        reps: '10-15',
                        rest: 60,
                        muscle: 'Arms',
                        difficulty: 'beginner',
                        completed: false
                    }
                ]
            },
            wednesday: {
                title: 'Rest or Cardio',
                duration: 30,
                exercises: [
                    {
                        id: 10,
                        name: 'Light Jogging',
                        description: 'Light cardio for active recovery',
                        sets: 1,
                        reps: '30 min',
                        rest: 0,
                        muscle: 'Cardio',
                        difficulty: 'beginner',
                        completed: false
                    },
                    {
                        id: 11,
                        name: 'Stretching',
                        description: 'Full body stretching routine',
                        sets: 1,
                        reps: '15 min',
                        rest: 0,
                        muscle: 'Core',
                        difficulty: 'beginner',
                        completed: false
                    }
                ]
            },
            thursday: {
                title: 'Legs & Shoulders',
                duration: 75,
                exercises: [
                    {
                        id: 12,
                        name: 'Squats',
                        description: 'Compound movement for legs and glutes',
                        sets: 4,
                        reps: '8-12',
                        rest: 90,
                        muscle: 'Legs',
                        difficulty: 'intermediate',
                        completed: false
                    },
                    {
                        id: 13,
                        name: 'Deadlifts',
                        description: 'Compound movement for posterior chain',
                        sets: 4,
                        reps: '6-8',
                        rest: 120,
                        muscle: 'Legs',
                        difficulty: 'advanced',
                        completed: false
                    },
                    {
                        id: 14,
                        name: 'Lunges',
                        description: 'Unilateral leg exercise',
                        sets: 3,
                        reps: '10-12 each',
                        rest: 60,
                        muscle: 'Legs',
                        difficulty: 'intermediate',
                        completed: false
                    },
                    {
                        id: 15,
                        name: 'Overhead Press',
                        description: 'Compound movement for shoulders',
                        sets: 4,
                        reps: '8-10',
                        rest: 90,
                        muscle: 'Shoulders',
                        difficulty: 'intermediate',
                        completed: false
                    },
                    {
                        id: 16,
                        name: 'Lateral Raises',
                        description: 'Isolation exercise for side delts',
                        sets: 3,
                        reps: '12-15',
                        rest: 60,
                        muscle: 'Shoulders',
                        difficulty: 'beginner',
                        completed: false
                    },
                    {
                        id: 17,
                        name: 'Face Pulls',
                        description: 'Exercise for rear delts and upper back',
                        sets: 3,
                        reps: '15-20',
                        rest: 60,
                        muscle: 'Shoulders',
                        difficulty: 'beginner',
                        completed: false
                    }
                ]
            },
            friday: {
                title: 'Full Body',
                duration: 90,
                exercises: [
                    {
                        id: 18,
                        name: 'Deadlifts',
                        description: 'Full body compound movement',
                        sets: 4,
                        reps: '5-8',
                        rest: 120,
                        muscle: 'Legs',
                        difficulty: 'advanced',
                        completed: false
                    },
                    {
                        id: 19,
                        name: 'Bench Press',
                        description: 'Upper body compound movement',
                        sets: 4,
                        reps: '8-10',
                        rest: 90,
                        muscle: 'Chest',
                        difficulty: 'intermediate',
                        completed: false
                    },
                    {
                        id: 20,
                        name: 'Pull-ups',
                        description: 'Upper body compound movement',
                        sets: 4,
                        reps: '6-10',
                        rest: 90,
                        muscle: 'Back',
                        difficulty: 'intermediate',
                        completed: false
                    },
                    {
                        id: 21,
                        name: 'Overhead Press',
                        description: 'Shoulder compound movement',
                        sets: 3,
                        reps: '8-10',
                        rest: 90,
                        muscle: 'Shoulders',
                        difficulty: 'intermediate',
                        completed: false
                    },
                    {
                        id: 22,
                        name: 'Rows',
                        description: 'Back compound movement',
                        sets: 3,
                        reps: '8-12',
                        rest: 60,
                        muscle: 'Back',
                        difficulty: 'intermediate',
                        completed: false
                    },
                    {
                        id: 23,
                        name: 'Squats',
                        description: 'Lower body compound movement',
                        sets: 3,
                        reps: '10-15',
                        rest: 90,
                        muscle: 'Legs',
                        difficulty: 'intermediate',
                        completed: false
                    },
                    {
                        id: 24,
                        name: 'Bicep Curls',
                        description: 'Arm isolation exercise',
                        sets: 2,
                        reps: '10-15',
                        rest: 60,
                        muscle: 'Arms',
                        difficulty: 'beginner',
                        completed: false
                    },
                    {
                        id: 25,
                        name: 'Tricep Extensions',
                        description: 'Arm isolation exercise',
                        sets: 2,
                        reps: '10-15',
                        rest: 60,
                        muscle: 'Arms',
                        difficulty: 'beginner',
                        completed: false
                    }
                ]
            },
            saturday: {
                title: 'Core & Cardio',
                duration: 45,
                exercises: [
                    {
                        id: 26,
                        name: 'Plank',
                        description: 'Core stability exercise',
                        sets: 3,
                        reps: '60 seconds',
                        rest: 60,
                        muscle: 'Core',
                        difficulty: 'beginner',
                        completed: false
                    },
                    {
                        id: 27,
                        name: 'Crunches',
                        description: 'Abdominal exercise',
                        sets: 3,
                        reps: '15-20',
                        rest: 45,
                        muscle: 'Core',
                        difficulty: 'beginner',
                        completed: false
                    },
                    {
                        id: 28,
                        name: 'HIIT Cardio',
                        description: 'High intensity interval training',
                        sets: 1,
                        reps: '20 min',
                        rest: 0,
                        muscle: 'Cardio',
                        difficulty: 'intermediate',
                        completed: false
                    },
                    {
                        id: 29,
                        name: 'Russian Twists',
                        description: 'Oblique exercise',
                        sets: 3,
                        reps: '20 total',
                        rest: 60,
                        muscle: 'Core',
                        difficulty: 'intermediate',
                        completed: false
                    }
                ]
            },
            sunday: {
                title: 'Rest Day',
                duration: 0,
                exercises: []
            }
        };
    }

    init() {
        this.setupEventListeners();
        this.loadDayContent(this.currentDay);
        this.updateOverallProgress();
    }

    setupEventListeners() {
        // View toggle buttons
        document.getElementById('dayView').addEventListener('click', () => this.switchView('day'));
        document.getElementById('weekView').addEventListener('click', () => this.switchView('week'));

        // Day cards
        document.querySelectorAll('.day-card').forEach(card => {
            card.addEventListener('click', () => {
                const day = card.dataset.day;
                this.selectDay(day);
            });
        });

        // Modal controls
        document.getElementById('addExerciseBtn').addEventListener('click', () => this.openModal());
        document.getElementById('closeModal').addEventListener('click', () => this.closeModal());
        document.getElementById('cancelBtn').addEventListener('click', () => this.closeModal());
        document.getElementById('exerciseForm').addEventListener('submit', (e) => this.handleFormSubmit(e));

        // Close modal on outside click
        document.getElementById('exerciseModal').addEventListener('click', (e) => {
            if (e.target.id === 'exerciseModal') {
                this.closeModal();
            }
        });
    }

    switchView(view) {
        this.currentView = view;
        document.querySelectorAll('.view-btn').forEach(btn => btn.classList.remove('active'));
        document.getElementById(view + 'View').classList.add('active');

        if (view === 'week') {
            this.showWeekView();
        } else {
            this.showDayView();
        }
    }

    showWeekView() {
        // This would show a week overview - for now, we'll keep it simple
        alert('Week view would show all exercises for the week in a calendar format');
        this.switchView('day');
    }

    showDayView() {
        this.loadDayContent(this.currentDay);
    }

    selectDay(day) {
        this.currentDay = day;
        
        // Update active day card
        document.querySelectorAll('.day-card').forEach(card => {
            card.classList.remove('active');
        });
        document.querySelector(`[data-day="${day}"]`).classList.add('active');

        // Load day content
        this.loadDayContent(day);
    }

    loadDayContent(day) {
        const dayData = this.workoutData[day];
        
        // Update header
        document.getElementById('currentDay').textContent = day.charAt(0).toUpperCase() + day.slice(1);
        document.getElementById('currentWorkout').textContent = dayData.title;
        document.getElementById('currentDuration').textContent = dayData.duration + ' min';

        // Update exercises list
        this.renderExercises(dayData.exercises);

        // Update summary
        this.updateSummary(dayData.exercises);
    }

    renderExercises(exercises) {
        const container = document.getElementById('exercisesList');
        container.innerHTML = '';

        exercises.forEach(exercise => {
            const exerciseCard = this.createExerciseCard(exercise);
            container.appendChild(exerciseCard);
        });
    }

    createExerciseCard(exercise) {
        const card = document.createElement('div');
        card.className = 'exercise-card';
        card.dataset.exerciseId = exercise.id;

        card.innerHTML = `
            <div class="exercise-checkbox ${exercise.completed ? 'checked' : ''}" data-exercise-id="${exercise.id}"></div>
            <div class="exercise-content">
                <h3 class="exercise-name">${exercise.name}</h3>
                <p class="exercise-description">${exercise.description}</p>
                <div class="exercise-details">
                    <span class="detail-item sets">
                        <i class="fas fa-layer-group"></i>
                        <strong>Sets:</strong> ${exercise.sets}
                    </span>
                    <span class="detail-item reps">
                        <i class="fas fa-repeat"></i>
                        <strong>Reps:</strong> ${exercise.reps}
                    </span>
                    <span class="detail-item rest">
                        <i class="fas fa-clock"></i>
                        <strong>Rest:</strong> ${exercise.rest}s
                    </span>
                </div>
                <div class="exercise-tags">
                    <span class="tag muscle">${exercise.muscle}</span>
                    <span class="tag difficulty ${exercise.difficulty}">${exercise.difficulty}</span>
                </div>
            </div>
            <div class="exercise-actions">
                <button class="action-btn edit-btn" data-exercise-id="${exercise.id}">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="action-btn delete-btn" data-exercise-id="${exercise.id}">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;

        // Add event listeners
        const checkbox = card.querySelector('.exercise-checkbox');
        checkbox.addEventListener('click', () => this.toggleExerciseComplete(exercise.id));

        const editBtn = card.querySelector('.edit-btn');
        editBtn.addEventListener('click', () => this.editExercise(exercise.id));

        const deleteBtn = card.querySelector('.delete-btn');
        deleteBtn.addEventListener('click', () => this.deleteExercise(exercise.id));

        return card;
    }

    toggleExerciseComplete(exerciseId) {
        const exercise = this.findExercise(exerciseId);
        if (exercise) {
            exercise.completed = !exercise.completed;
            const checkbox = document.querySelector(`.exercise-checkbox[data-exercise-id="${exerciseId}"]`);
            checkbox.classList.toggle('checked');
            
            this.updateDayProgress(this.currentDay);
            this.updateOverallProgress();
        }
    }

    updateDayProgress(day) {
        const dayData = this.workoutData[day];
        const completed = dayData.exercises.filter(ex => ex.completed).length;
        const total = dayData.exercises.length;
        const percentage = total > 0 ? (completed / total) * 100 : 0;

        // Update day card progress
        const dayCard = document.querySelector(`[data-day="${day}"]`);
        const progressText = dayCard.querySelector('.progress-text');
        const progressFill = dayCard.querySelector('.progress-fill');
        
        progressText.textContent = `${completed}/${total}`;
        progressFill.style.width = `${percentage}%`;

        // Update current day summary
        if (day === this.currentDay) {
            document.getElementById('completedExercises').textContent = `${completed}/${total}`;
        }
    }

    updateOverallProgress() {
        let totalExercises = 0;
        let completedExercises = 0;

        Object.values(this.workoutData).forEach(dayData => {
            totalExercises += dayData.exercises.length;
            completedExercises += dayData.exercises.filter(ex => ex.completed).length;
        });

        document.getElementById('progressText').textContent = `${completedExercises}/${totalExercises} exercises completed`;
    }

    updateSummary(exercises) {
        const totalSets = exercises.reduce((sum, ex) => sum + ex.sets, 0);
        const completed = exercises.filter(ex => ex.completed).length;

        document.getElementById('totalSets').textContent = totalSets;
        document.getElementById('totalExercises').textContent = exercises.length;
        document.getElementById('completedExercises').textContent = `${completed}/${exercises.length}`;
    }

    openModal(exerciseId = null) {
        const modal = document.getElementById('exerciseModal');
        const modalTitle = document.getElementById('modalTitle');
        const form = document.getElementById('exerciseForm');

        if (exerciseId) {
            const exercise = this.findExercise(exerciseId);
            if (exercise) {
                modalTitle.textContent = 'Edit Exercise';
                document.getElementById('exerciseName').value = exercise.name;
                document.getElementById('exerciseDescription').value = exercise.description;
                document.getElementById('exerciseSets').value = exercise.sets;
                document.getElementById('exerciseReps').value = exercise.reps;
                document.getElementById('exerciseRest').value = exercise.rest;
                document.getElementById('exerciseMuscle').value = exercise.muscle;
                document.getElementById('exerciseDifficulty').value = exercise.difficulty;
                this.editingExerciseId = exerciseId;
            }
        } else {
            modalTitle.textContent = 'Add Exercise';
            form.reset();
            this.editingExerciseId = null;
        }

        modal.classList.add('active');
    }

    closeModal() {
        const modal = document.getElementById('exerciseModal');
        modal.classList.remove('active');
        this.editingExerciseId = null;
    }

    handleFormSubmit(e) {
        e.preventDefault();

        const exerciseData = {
            name: document.getElementById('exerciseName').value,
            description: document.getElementById('exerciseDescription').value,
            sets: parseInt(document.getElementById('exerciseSets').value),
            reps: document.getElementById('exerciseReps').value,
            rest: parseInt(document.getElementById('exerciseRest').value),
            muscle: document.getElementById('exerciseMuscle').value,
            difficulty: document.getElementById('exerciseDifficulty').value,
            completed: false
        };

        if (this.editingExerciseId) {
            this.updateExercise(this.editingExerciseId, exerciseData);
        } else {
            this.addExercise(exerciseData);
        }

        this.closeModal();
    }

    addExercise(exerciseData) {
        const newId = Math.max(...Object.values(this.workoutData).flatMap(day => 
            day.exercises.map(ex => ex.id)
        )) + 1;

        const newExercise = {
            id: newId,
            ...exerciseData
        };

        this.workoutData[this.currentDay].exercises.push(newExercise);
        this.loadDayContent(this.currentDay);
        this.updateDayProgress(this.currentDay);
        this.updateOverallProgress();
    }

    updateExercise(exerciseId, exerciseData) {
        const exercise = this.findExercise(exerciseId);
        if (exercise) {
            Object.assign(exercise, exerciseData);
            this.loadDayContent(this.currentDay);
            this.updateDayProgress(this.currentDay);
        }
    }

    editExercise(exerciseId) {
        this.openModal(exerciseId);
    }

    deleteExercise(exerciseId) {
        if (confirm('Are you sure you want to delete this exercise?')) {
            const dayData = this.workoutData[this.currentDay];
            dayData.exercises = dayData.exercises.filter(ex => ex.id !== exerciseId);
            this.loadDayContent(this.currentDay);
            this.updateDayProgress(this.currentDay);
            this.updateOverallProgress();
        }
    }

    findExercise(exerciseId) {
        for (const dayData of Object.values(this.workoutData)) {
            const exercise = dayData.exercises.find(ex => ex.id === exerciseId);
            if (exercise) return exercise;
        }
        return null;
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new WorkoutPlanner();
});
