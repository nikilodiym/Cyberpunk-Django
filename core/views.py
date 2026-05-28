from django.shortcuts import render

# Create your views here.

def home(request):
    return render(request,'main/home.html')

def about(request):
    return render(request,'about.html')

def systems(request):
    return render(request,'systems.html')

def stats(request):
    return render(request,'stats.html')

def contact(request):
    return render(request,'contact.html')

