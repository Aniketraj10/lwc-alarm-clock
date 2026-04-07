import { LightningElement } from 'lwc';
import clockImage from '@salesforce/resourceUrl/Clock_Image';

export default class AlarmClockApp extends LightningElement {
    clockImageUrl = clockImage;
    CurrentTime = '';
    hours = [];
    minutes = [];

    selectedHour = '';
    selectedMinute = '';
    selectedAmPm = '';

    alarmSet = false;
    alarmTime = '';

    connectedCallback() {
        this.currentTimeHandler();
        this.createHours();
        this.createMinutes();
    }

    currentTimeHandler() {
        setInterval(() => {
            let dateTime = new Date();
            let hour = dateTime.getHours();
            let min = dateTime.getMinutes();
            let sec = dateTime.getSeconds();
            let ampm = 'AM';

            if (hour === 0) {
                hour = 12;
            } else if (hour >= 12) {
                if (hour > 12) hour -= 12;
                ampm = 'PM';
            }

            hour = hour.toString().padStart(2, '0');
            min = min.toString().padStart(2, '0');
            sec = sec.toString().padStart(2, '0');

            this.CurrentTime = `${hour}:${min}:${sec} ${ampm}`;

            if (this.alarmSet && `${hour}:${min} ${ampm}` === this.alarmTime) {
                alert('Alarm ringing!');
                this.alarmSet = false;
            }
        }, 1000);
    }

    createHours() {
        const hrs = [];
        for (let i = 1; i <= 12; i++) {
            hrs.push(i.toString().padStart(2, '0'));
        }
        this.hours = hrs;
    }

    createMinutes() {
        const mins = [];
        for (let i = 0; i < 60; i++) {
            mins.push(i.toString().padStart(2, '0'));
        }
        this.minutes = mins;
    }

    handleHourChange(event) {
        this.selectedHour = event.target.value;
    }

    handleMinuteChange(event) {
        this.selectedMinute = event.target.value;
    }

    handleAmPmChange(event) {
        this.selectedAmPm = event.target.value;
    }

    setAlarm() {
        if (this.selectedHour && this.selectedMinute && this.selectedAmPm) {
            this.alarmTime = `${this.selectedHour}:${this.selectedMinute} ${this.selectedAmPm}`;
            this.alarmSet = true;
        } else {
            alert('Please select hour, minute, and AM/PM to set the alarm.');
        }
    }

    ClearAlarm() {
        alarmSet = false
        this.alarmTime = ''
        this.selectedHour = '';
        this.selectedMinute = '';
        this.selectedAmPm = '';
    }
}
